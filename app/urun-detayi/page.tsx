'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function ProductDetailPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="animate-scale-in">
              <div className="glass-effect rounded-3xl p-8 sticky top-24">
                <div className="relative aspect-square bg-gradient-to-br from-primary-50 via-white to-accent-50 rounded-2xl flex items-center justify-center mb-6 overflow-hidden">
                  <Image
                    src="/product.webp"
                    alt="Gizli Bahçe Çubuklu Oda Kokusu 100ml"
                    width={500}
                    height={500}
                    className="object-contain w-full h-full p-8 hover:scale-110 transition-transform duration-500"
                    priority
                  />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white px-6 py-3 rounded-full font-bold text-2xl shadow-lg">
                    689 TL
                  </div>
                </div>
                <a
                  href="https://www.karakarhome.com.tr/gizli-bahce-oda-kokusu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 text-center animate-glow"
                >
                  Hemen Sipariş Ver
                </a>
              </div>
            </div>

            <div className="space-y-8 animate-fade-in">
              <div>
                <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">
                  <span className="gradient-text">Gizli Bahçe</span>
                  <br />
                  <span className="text-gray-800">Çubuklu Oda Kokusu</span>
                </h1>
                
                <div className="flex items-baseline gap-4 mb-4">
                  <div className="text-5xl font-bold gradient-text">689 TL</div>
                  <div className="text-gray-500 line-through text-xl">799 TL</div>
                </div>
                
                <p className="text-xl text-gray-600 leading-relaxed">
                  <strong>100ml premium şişe</strong> içinde sunulan <em>bambu çubuklu</em> koku deneyimi. 
                  Yaşam alanlarınıza <u>doğanın büyüsünü</u> taşıyan muhteşem bir ürün. 
                  <Link href="/hakkimizda" className="text-primary-600 hover:text-primary-700 font-semibold underline">
                    Markamız hakkında bilgi alın
                  </Link> veya 
                  <Link href="/" className="text-primary-600 hover:text-primary-700 font-semibold underline ml-1">
                    ana sayfaya dönün
                  </Link>
                </p>
              </div>

              <div className="glass-effect rounded-2xl p-6">
                <h2 className="font-display text-2xl font-bold mb-4 gradient-text">Ürün Özellikleri</h2>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700"><strong>100ml</strong> premium cam şişe tasarımı</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700"><em>Doğal bambu çubuklar</em> ile uzun süreli koku yayılımı</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700"><u>Yüksek konsantrasyonlu</u> doğal esans formülü</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700"><strong>6-8 hafta</strong> kesintisiz koku deneyimi</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700"><em>15-25 m²</em> alan için ideal kapsama</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">KARAKAR HOME <strong>kalite garantisi</strong></span>
                  </li>
                </ul>
              </div>

              <div className="glass-effect rounded-2xl p-6 bg-gradient-to-br from-primary-50 to-accent-50">
                <h3 className="font-bold text-lg mb-3 text-gray-800">Hızlı Bilgiler</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Hacim</div>
                    <div className="font-bold text-gray-800">100ml</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Kullanım Süresi</div>
                    <div className="font-bold text-gray-800">6-8 Hafta</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Kapsama Alanı</div>
                    <div className="font-bold text-gray-800">15-25 m²</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Üretici</div>
                    <div className="font-bold text-gray-800">KARAKAR HOME</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <section className="glass-effect rounded-3xl p-8">
              <h2 className="font-display text-3xl font-bold mb-6 text-center gradient-text">Detaylı Ürün Açıklaması</h2>
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">
                  Gizli Bahçe çubuklu oda kokusu, <strong>modern yaşam alanlarına</strong> doğanın eşsiz kokusunu taşır. 
                  100ml premium cam şişede sunulan ürünümüz, <em>yüksek kaliteli doğal esanslar</em> içerir.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Bambu çubuklar sayesinde koku <u>yavaşça salınır</u>. Bu yöntem, elektrik veya ısı gerektirmez; 
                  <strong>güvenli</strong> ve <em>ekonomik</em> bir çözüm sunar. Mekanlarınız haftalarca ferah kalır.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Ürünümüz, <strong>ev</strong>, ofis, mağaza gibi farklı alanlarda kullanılabilir. 
                  15-25 m² alanlar için <em>ideal kapsama</em> sağlar; koku yoğunluğunu çubuk sayısıyla ayarlayabilirsiniz.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  KARAKAR HOME olarak, <u>müşteri memnuniyetini</u> ön planda tutuyoruz. 
                  Her ürünümüz <strong>kalite kontrol</strong> süreçlerinden geçer; size en iyisini sunmayı hedefleriz.
                </p>
              </div>
            </section>

            <section className="glass-effect rounded-3xl p-8">
              <h2 className="font-display text-3xl font-bold mb-6 text-center gradient-text">Kullanım Alanları</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-6 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl hover-lift">
                  <div className="text-4xl mb-4 text-center">🏠</div>
                  <h3 className="font-bold text-center mb-3 text-gray-800">Ev</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Salon ve oturma odası</li>
                    <li>• Yatak odası</li>
                    <li>• Banyo</li>
                    <li>• Mutfak</li>
                    <li>• Koridor</li>
                  </ul>
                </div>
                <div className="p-6 bg-gradient-to-br from-accent-50 to-accent-100 rounded-xl hover-lift">
                  <div className="text-4xl mb-4 text-center">💼</div>
                  <h3 className="font-bold text-center mb-3 text-gray-800">İş Yeri</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Ofis odaları</li>
                    <li>• Toplantı salonları</li>
                    <li>• Resepsiyon</li>
                    <li>• Çalışma alanları</li>
                    <li>• Dinlenme odası</li>
                  </ul>
                </div>
                <div className="p-6 bg-gradient-to-br from-luxury-50 to-luxury-100 rounded-xl hover-lift">
                  <div className="text-4xl mb-4 text-center">🏪</div>
                  <h3 className="font-bold text-center mb-3 text-gray-800">Ticari</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Mağaza ve butik</li>
                    <li>• Showroom</li>
                    <li>• Otel lobisi</li>
                    <li>• Spa ve güzellik merkezi</li>
                    <li>• Restoran</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="glass-effect rounded-3xl p-8">
              <h2 className="font-display text-3xl font-bold mb-6 text-center gradient-text">Sıkça Sorulan Sorular</h2>
              <div className="space-y-4">
                <div className="p-6 bg-white rounded-xl border-l-4 border-primary-500">
                  <h3 className="font-bold text-gray-800 mb-2">Ürün ne kadar süre dayanır?</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Gizli Bahçe çubuklu oda kokusu, <strong>normal kullanımda</strong> 6-8 hafta boyunca koku yayar. 
                    Süre, <em>oda büyüklüğü</em> ve kullanılan çubuk sayısına göre değişebilir.
                  </p>
                </div>
                <div className="p-6 bg-white rounded-xl border-l-4 border-accent-500">
                  <h3 className="font-bold text-gray-800 mb-2">Kaç çubuk kullanmalıyım?</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    İlk kullanımda <strong>3-4 çubuk</strong> yeterlidir. Daha yoğun koku için <em>çubuk sayısını</em> artırabilirsiniz; 
                    hafif koku tercih ederseniz <u>azaltabilirsiniz</u>.
                  </p>
                </div>
                <div className="p-6 bg-white rounded-xl border-l-4 border-luxury-500">
                  <h3 className="font-bold text-gray-800 mb-2">Çubukları ne sıklıkla çevirmem gerekir?</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Haftada <strong>bir kez</strong> çubukları ters çevirmenizi öneririz. 
                    Bu işlem, <em>koku yoğunluğunu</em> taze tutar; ürün ömrünü <u>maksimize eder</u>.
                  </p>
                </div>
                <div className="p-6 bg-white rounded-xl border-l-4 border-primary-500">
                  <h3 className="font-bold text-gray-800 mb-2">Hangi alanlarda kullanabilirim?</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    <strong>Ev, ofis, mağaza</strong> gibi tüm kapalı alanlarda kullanabilirsiniz. 
                    15-25 m² alanlar için <em>ideal</em> kapsama sağlar; daha büyük alanlarda birden fazla ürün kullanabilirsiniz.
                  </p>
                </div>
                <div className="p-6 bg-white rounded-xl border-l-4 border-accent-500">
                  <h3 className="font-bold text-gray-800 mb-2">Ürün güvenli mi?</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Evet, <strong>doğal esanslar</strong> kullanıyoruz. Elektrik veya ısı gerektirmediği için <em>güvenlidir</em>. 
                    Ancak çocukların ve evcil hayvanların <u>erişemeyeceği</u> yerlerde bulundurmalısınız.
                  </p>
                </div>
              </div>
            </section>

            <section className="glass-effect rounded-3xl p-8 bg-gradient-to-br from-primary-600 via-accent-600 to-luxury-600 text-white text-center">
              <h2 className="font-display text-3xl font-bold mb-4">Gizli Bahçe&apos;yi Deneyin</h2>
              <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
                Yaşam alanlarınıza <strong>doğanın büyüsünü</strong> taşıyan premium oda kokusu deneyimi
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://www.karakarhome.com.tr/gizli-bahce-oda-kokusu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white text-primary-600 font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  Hemen Sipariş Ver
                </a>
                <Link
                  href="/iletisim"
                  className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-primary-600 transition-all duration-300"
                >
                  Bize Ulaşın
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
