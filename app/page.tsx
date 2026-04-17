'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = document.querySelectorAll('.fade-in-section')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen">
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-100 via-accent-50 to-luxury-100 opacity-60"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-accent-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-luxury-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-up">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="gradient-text">Gizli Bahçe</span>
                <br />
                <span className="text-gray-800">Çubuklu Oda Kokusu</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
                <strong>100ml premium şişe</strong> içinde sunulan <em>bambu çubuklu</em> koku deneyimi. Yaşam alanlarınıza <u>doğanın eşsiz kokusunu</u> taşıyan muhteşem bir ürün.
              </p>

              <div className="flex items-center gap-4 mb-6">
                <div className="text-4xl font-bold gradient-text">689 TL</div>
                <div className="text-sm text-gray-600">
                  <div>100ml Premium Şişe</div>
                  <div>Ücretsiz Kargo</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://www.karakarhome.com.tr/gizli-bahce-oda-kokusu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 text-center animate-glow"
                >
                  Hemen Sipariş Ver
                </a>
                <Link
                  href="/urun-detayi"
                  className="px-8 py-4 bg-white text-primary-600 font-semibold rounded-full border-2 border-primary-600 hover:bg-primary-50 transition-all duration-300 text-center"
                >
                  Ürün Detayları
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-8">
                <div className="text-center p-4 glass-effect rounded-xl hover-lift">
                  <div className="text-3xl font-bold gradient-text">100ml</div>
                  <div className="text-sm text-gray-600 mt-1">Premium Şişe</div>
                </div>
                <div className="text-center p-4 glass-effect rounded-xl hover-lift">
                  <div className="text-3xl font-bold gradient-text">Bambu</div>
                  <div className="text-sm text-gray-600 mt-1">Doğal Çubuklar</div>
                </div>
                <div className="text-center p-4 glass-effect rounded-xl hover-lift">
                  <div className="text-3xl font-bold gradient-text">Kalıcı</div>
                  <div className="text-sm text-gray-600 mt-1">Uzun Ömürlü</div>
                </div>
              </div>
            </div>

            <div className="relative animate-scale-in">
              <div className="relative z-10 glass-effect rounded-3xl p-8 hover-lift">
                <div className="relative aspect-square bg-gradient-to-br from-primary-50 via-white to-accent-50 rounded-2xl flex items-center justify-center overflow-hidden">
                  <Image
                    src="/product.webp"
                    alt="Gizli Bahçe Çubuklu Oda Kokusu 100ml"
                    width={500}
                    height={500}
                    className="object-contain w-full h-full p-8 hover:scale-110 transition-transform duration-500"
                    priority
                  />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
                    689 TL
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-primary-400 to-accent-400 rounded-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white fade-in-section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              <span className="gradient-text">Neden Gizli Bahçe?</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Yaşam alanlarınızı <strong>doğal aromalarla</strong> buluşturan premium koku deneyimi. 
              <Link href="/hakkimizda" className="text-primary-600 hover:text-primary-700 font-semibold ml-1 underline">
                Markamız hakkında daha fazla bilgi
              </Link>
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 glass-effect rounded-2xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Premium Kalite</h3>
              <p className="text-gray-600 leading-relaxed">
                Özenle seçilmiş <strong>doğal esanslar</strong> kullanılarak üretildi. Her damla, <em>yüksek konsantrasyonlu</em> formülasyonla hazırlandı.
              </p>
            </div>

            <div className="p-8 glass-effect rounded-2xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Uzun Süreli Etki</h3>
              <p className="text-gray-600 leading-relaxed">
                <u>Bambu çubuklar</u> sayesinde koku yavaşça salınır. Haftalarca <strong>kesintisiz</strong> koku deneyimi yaşarsınız.
              </p>
            </div>

            <div className="p-8 glass-effect rounded-2xl hover-lift">
              <div className="w-16 h-16 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Kolay Kullanım</h3>
              <p className="text-gray-600 leading-relaxed">
                Şişeyi açın, <em>bambu çubukları</em> yerleştirin. Dakikalar içinde <strong>ferahlatıcı</strong> aromalar evinizi sarar.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-primary-50 fade-in-section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
                <span className="gradient-text">Kullanım Alanları</span>
              </h2>
              <p className="text-gray-700 mb-8 leading-relaxed">
                Gizli Bahçe çubuklu oda kokusu, <strong>her mekan</strong> için ideal çözüm sunar. Evinizden ofisinize, <em>yaşam alanlarınızın tamamında</em> kullanabilirsiniz. 
                <Link href="/urun-detayi" className="text-primary-600 hover:text-primary-700 font-semibold underline">
                  Detaylı ürün özelliklerini inceleyin
                </Link>
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🏠</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Ev Ortamları</h4>
                    <p className="text-gray-600 text-sm">Salon, yatak odası, banyo gibi <strong>özel alanlarınızda</strong> huzur veren koku deneyimi</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">💼</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">İş Yerleri</h4>
                    <p className="text-gray-600 text-sm">Ofis, <em>toplantı odası</em> ve çalışma alanlarında <u>profesyonel atmosfer</u> yaratır</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-luxury-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🏪</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Ticari Alanlar</h4>
                    <p className="text-gray-600 text-sm">Mağaza, <strong>showroom</strong> ve müşteri kabul alanlarında <em>unutulmaz izlenim</em> bırakır</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="glass-effect rounded-3xl p-8">
                <h3 className="font-display text-2xl font-bold mb-6 text-center gradient-text">Teknik Özellikler</h3>
                <table className="w-full">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-gray-700">Hacim</td>
                      <td className="py-4 text-gray-600">100ml Premium Şişe</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-gray-700">Çubuk Tipi</td>
                      <td className="py-4 text-gray-600">Doğal Bambu</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-gray-700">Kullanım Süresi</td>
                      <td className="py-4 text-gray-600">6-8 Hafta</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-gray-700">Kapsama Alanı</td>
                      <td className="py-4 text-gray-600">15-25 m²</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-gray-700">Üretim</td>
                      <td className="py-4 text-gray-600">KARAKAR HOME</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-gray-700">Menşei</td>
                      <td className="py-4 text-gray-600">Pendik, İstanbul</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white fade-in-section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-12 text-center">
              <span className="gradient-text">Kullanım Talimatları</span>
            </h2>

            <div className="space-y-6">
              <div className="flex items-start space-x-6 p-6 glass-effect rounded-2xl hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Şişeyi Hazırlayın</h3>
                  <p className="text-gray-600 leading-relaxed">
                    <strong>100ml şişenin</strong> kapağını dikkatlice açın. Ürünü <em>düz bir yüzeye</em> yerleştirin; devrilme riskini ortadan kaldırın.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 p-6 glass-effect rounded-2xl hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Bambu Çubukları Yerleştirin</h3>
                  <p className="text-gray-600 leading-relaxed">
                    <u>Doğal bambu çubukları</u> şişenin içine daldırın. İlk kullanımda <strong>3-4 çubuk</strong> yeterlidir; koku yoğunluğunu ayarlayabilirsiniz.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 p-6 glass-effect rounded-2xl hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Kokuyu Yayın</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Çubuklar <em>esansı emerek</em> havaya yayar. İlk <strong>24 saat</strong> içinde koku yoğunlaşır; mekanınız ferahlar.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 p-6 glass-effect rounded-2xl hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl">
                  4
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Bakım ve Yenileme</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Haftada bir çubukları <strong>ters çevirin</strong>. Koku yoğunluğu azaldığında <u>yeni çubuklar</u> ekleyin; tazelik devam eder.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary-600 via-accent-600 to-luxury-600 text-white fade-in-section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
            Gizli Bahçe ile Tanışın
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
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
        </div>
      </section>
    </div>
  )
}
