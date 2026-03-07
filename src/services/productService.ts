import {
  collection,
  query,
  orderBy,
  limit,
  startAfter,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  where,
  serverTimestamp,
  DocumentSnapshot,
} from "firebase/firestore";
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import { db, storage } from "@/firebase";
import type { Product } from "@/types/product";

const PAGE_SIZE = 12;

/** 판매자 상품 목록 (무한스크롤용) */
export async function fetchSellerProducts(
  sellerId: string,
  lastDoc?: DocumentSnapshot
): Promise<{ products: Product[]; lastDoc: DocumentSnapshot | null }> {
  let q = query(
    collection(db, "products"),
    where("sellerId", "==", sellerId),
    orderBy("createdAt", "desc"),
    limit(PAGE_SIZE)
  );
  if (lastDoc) q = query(q, startAfter(lastDoc));

  const snap = await getDocs(q);
  const products = snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    createdAt: d.data().createdAt?.toMillis?.() ?? Date.now(),
  })) as Product[];

  return {
    products,
    lastDoc: snap.docs.length === PAGE_SIZE ? snap.docs[snap.docs.length - 1] : null,
  };
}

/** 이미지 Storage 업로드 */
async function uploadImage(file: File, path: string): Promise<string> {
  const imgRef = ref(storage, path);
  await uploadBytes(imgRef, file);
  return getDownloadURL(imgRef);
}

/** Storage URL → path 추출 */
function urlToPath(url: string): string {
  const decoded = decodeURIComponent(url);
  const match = decoded.match(/\/o\/(.+?)\?/);
  return match ? match[1] : "";
}

/** 상품 등록 */
export async function createProduct(
  data: { title: string; description: string; price: number },
  images: File[],
  seller: { uid: string; name: string }
): Promise<void> {
  const urls = await Promise.all(
    images.map((file) =>
      uploadImage(file, `products/${seller.uid}/${Date.now()}_${file.name}`)
    )
  );
  await addDoc(collection(db, "products"), {
    ...data,
    images: urls,
    sellerId: seller.uid,
    sellerName: seller.name,
    createdAt: serverTimestamp(),
  });
}

/** 상품 수정 */
export async function updateProduct(
  productId: string,
  data: { title: string; description: string; price: number },
  newImages: File[],
  existingImageUrls: string[], // 유지할 기존 이미지 URLs
  deletedImageUrls: string[]   // 삭제할 기존 이미지 URLs
): Promise<void> {
  // 삭제된 이미지 Storage에서 제거
  await Promise.all(
    deletedImageUrls.map((url) => {
      const path = urlToPath(url);
      if (!path) return Promise.resolve();
      return deleteObject(ref(storage, path)).catch(() => { });
    })
  );

  // 새 이미지 업로드
  const newUrls = await Promise.all(
    newImages.map((file) =>
      uploadImage(file, `products/${Date.now()}_${file.name}`)
    )
  );

  await updateDoc(doc(db, "products", productId), {
    ...data,
    images: [...existingImageUrls, ...newUrls],
  });
}

/** 상품 삭제 */
export async function deleteProduct(product: Product): Promise<void> {
  await Promise.all(
    product.images.map((url) => {
      const path = urlToPath(url);
      if (!path) return Promise.resolve();
      return deleteObject(ref(storage, path)).catch(() => { });
    })
  );
  await deleteDoc(doc(db, "products", product.id));
}
