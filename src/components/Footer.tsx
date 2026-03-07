export const Footer = () => {
  return (
    <footer className="w-full bg-gray-50 mt-32 pt-16 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h4 className="font-bold text-xl mb-6 tracking-wider">BYMONO REF</h4>
          <p className="text-sm text-gray-500 mb-2">프리미엄 빅사이즈 쇼핑몰 컨셉</p>
          <p className="text-xs text-gray-400">당신의 체형에 딱 맞는 핏을 찾으세요.</p>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-sm text-gray-800">CUSTOMER CENTER</h4>
          <div className="text-gray-600 mb-2">
            <span className="text-2xl font-bold text-gray-900">1644-XXXX</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            OPEN 10:00 - 17:00<br />
            LUNCH 12:30 - 13:30<br />
            SAT, SUN, HOLIDAY OFF
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-sm text-gray-800">BANK INFO</h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            기업 123-4567-8901<br />
            국민 234-5678-9012<br />
            예금주: 주식회사 OOO
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-sm text-gray-800">FOLLOW US</h4>
          <div className="flex gap-4">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-black hover:text-white transition-colors text-xs font-bold text-gray-500">
              IG
            </div>
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-black hover:text-white transition-colors text-xs font-bold text-gray-500">
              FB
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-gray-200 text-xs text-gray-400">
        <p>© 2024 SHOP. All Rights Reserved.</p>
      </div>
    </footer>
  );
};
