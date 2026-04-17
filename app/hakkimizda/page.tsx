'use client'

import Link from 'next/link'
import { Metadata } from 'next'

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
              <span className="gradient-text">Hakkımızda</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Gizli Bahçe çubuklu oda kokusu, <strong>doğal aromalarla</strong> yaşam alanlarınızı <em>ferahlatan</em> premium bir üründür. 
              <Link href="/" className="text-primary-600 hover:text-primary-700 font-semibold underline">
                Ana sayfamızı ziyaret edin
              </Link>
            </p>
          </div>

          <div className="space-y-12">
            <section className="glass-effect rounded-3xl p-8 hover-lift">
              <h2 className="font-display text-2xl font-bold mb-4 gradient-text">Markamızın Hikayesi</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                KARAKAR HOME ailesi olarak, <strong>ev dekorasyonu</strong> ve <u>koku deneyimi</u> alanında uzmanlaştık. 
                Pendik İstanbul&apos;daki merkezimizden Türkiye&apos;nin dört bir yanına hizmet sunuyoruz.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Gizli Bahçe serisi, <em>doğanın eşsiz kokularını</em> modern yaşam alanlarına taşıma vizyonuyla doğdu. 
                Her ürünümüz, <strong>titiz kalite kontrol</strong> süreçlerinden geçer.
              </p>
              <p className="text-gray-700 leading-relaxed">
                100ml premium şişelerde sunulan formülasyonumuz, <u>uzun ömürlü</u> koku deneyimi sağlar. 
                Bambu çubuklar sayesinde koku yavaşça salınır; mekanlarınız haftalarca ferah kalır.
              </p>
            </section>

            <section className="glass-effect rounded-3xl p-8 hover-lift">
              <h2 className="font-display text-2xl font-bold mb-6 gradient-text">Değerlerimiz</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl">
                  <h3 className="text-lg font-bold mb-3 text-primary-800">Kalite Odaklılık</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    <strong>Yüksek standartlar</strong> belirledik. Her üretim aşamasında <em>detaylı kontroller</em> yapıyoruz; 
                    müşterilerimize <u>kusursuz ürünler</u> sunmayı hedefliyoruz.
                  </p>
                </div>
                <div className="p-6 bg-gradient-to-br from-accent-50 to-accent-100 rounded-xl">
                  <h3 className="text-lg font-bold mb-3 text-accent-800">Doğallık</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    <em>Doğal esanslar</em> kullanıyoruz. Yapay katkı maddelerinden uzak durarak <strong>saf aromalar</strong> yaratıyoruz; 
                    sağlığınızı ön planda tutuyoruz.
                  </p>
                </div>
                <div className="p-6 bg-gradient-to-br from-luxury-50 to-luxury-100 rounded-xl">
                  <h3 className="text-lg font-bold mb-3 text-luxury-800">Müşteri Memnuniyeti</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Geri bildirimlerinizi <strong>değerli</strong> buluyoruz. Her sorunuza <em>hızlı çözümler</em> üretiyoruz; 
                    <u>mükemmel hizmet</u> anlayışını benimsedik.
                  </p>
                </div>
                <div className="p-6 bg-gradient-to-br from-primary-50 to-accent-100 rounded-xl">
                  <h3 className="text-lg font-bold mb-3 text-primary-800">Sürdürülebilirlik</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    <strong>Çevre dostu</strong> üretim yöntemleri tercih ediyoruz. Bambu çubuklar gibi <em>yenilenebilir kaynaklar</em> kullanarak 
                    doğaya <u>saygılı</u> kalıyoruz.
                  </p>
                </div>
              </div>
            </section>

            <section className="glass-effect rounded-3xl p-8 hover-lift">
              <h2 className="font-display text-2xl font-bold mb-6 gradient-text">Üretim Sürecimiz</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Hammadde Seçimi</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      <strong>Doğal esansları</strong> titizlikle seçiyoruz. Tedarikçilerimiz <em>uluslararası standartlara</em> uygun çalışır; 
                      kalite garantisi verirler.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Formülasyon</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Uzman ekibimiz <u>özel karışımlar</u> hazırlar. Her koku notu <strong>dengeli</strong> şekilde ayarlanır; 
                      <em>harmonik aromalar</em> ortaya çıkar.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Üretim ve Paketleme</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      <strong>Modern tesislerde</strong> üretim yapıyoruz. 100ml şişelere <em>özenle</em> doldurulur; 
                      bambu çubuklar <u>hijyenik koşullarda</u> paketlenir.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold">
                    4
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Kalite Kontrol</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Her ürün <strong>test edilir</strong>. Koku yoğunluğu, <em>dayanıklılık</em> ve görsel kalite kontrol edilir; 
                      sadece <u>mükemmel olanlar</u> sevkiyata hazırlanır.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="glass-effect rounded-3xl p-8 hover-lift">
              <h2 className="font-display text-2xl font-bold mb-6 gradient-text">Neden Bizi Tercih Etmelisiniz?</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-primary-200">
                      <th className="text-left py-4 px-4 font-bold text-gray-800">Özellik</th>
                      <th className="text-left py-4 px-4 font-bold text-gray-800">Avantajımız</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="hover:bg-primary-50 transition-colors">
                      <td className="py-4 px-4 font-semibold text-gray-700">Ürün Kalitesi</td>
                      <td className="py-4 px-4 text-gray-600">Premium doğal esanslar, uzun ömürlü formülasyon</td>
                    </tr>
                    <tr className="hover:bg-primary-50 transition-colors">
                      <td className="py-4 px-4 font-semibold text-gray-700">Fiyat</td>
                      <td className="py-4 px-4 text-gray-600">Uygun fiyatlarla yüksek kalite sunuyoruz</td>
                    </tr>
                    <tr className="hover:bg-primary-50 transition-colors">
                      <td className="py-4 px-4 font-semibold text-gray-700">Teslimat</td>
                      <td className="py-4 px-4 text-gray-600">Türkiye geneline hızlı ve güvenli kargo</td>
                    </tr>
                    <tr className="hover:bg-primary-50 transition-colors">
                      <td className="py-4 px-4 font-semibold text-gray-700">Müşteri Desteği</td>
                      <td className="py-4 px-4 text-gray-600">7/24 WhatsApp ve canlı destek hizmeti</td>
                    </tr>
                    <tr className="hover:bg-primary-50 transition-colors">
                      <td className="py-4 px-4 font-semibold text-gray-700">Deneyim</td>
                      <td className="py-4 px-4 text-gray-600">Yıllardır ev dekorasyonu sektöründe hizmet</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="glass-effect rounded-3xl p-8 hover-lift bg-gradient-to-br from-primary-50 to-accent-50">
              <h2 className="font-display text-2xl font-bold mb-4 text-center gradient-text">İletişime Geçin</h2>
              <p className="text-gray-700 text-center mb-6 leading-relaxed">
                Gizli Bahçe ürünlerimiz hakkında <strong>detaylı bilgi</strong> almak ister misiniz? 
                Uzman ekibimiz <em>sorularınızı</em> yanıtlamaya hazır.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/iletisim"
                  className="px-8 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 text-center"
                >
                  Bize Ulaşın
                </Link>
                <Link
                  href="/urun-detayi"
                  className="px-8 py-3 bg-white text-primary-600 font-semibold rounded-full border-2 border-primary-600 hover:bg-primary-50 transition-all duration-300 text-center"
                >
                  Ürün Detayları
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
