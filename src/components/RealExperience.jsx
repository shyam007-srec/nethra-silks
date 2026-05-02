const galleryImages = [
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDodYAUmKeDb7qUH9qjBdypK5g4POeZXdamiW7V6UBZAx476DQ5rIzRtSGocN75oqrNXG8Z_JnpqoSNxUFkz-5LRsP-ia3l1ND6uBdO2BEtK6Gzyh97erto3x_XpCbBd06zIY2aaLZ3QA1OVYJsbpKtqVHH2bOYBmObmZJSZtMSyeNJVAVg0dU0u9alwAbbJLeZpEQwU0KGdmxjOWpYCe6ox1XZr2sKfCJ3VoHTBwQek0chaQgccBc3dxealtjWsYPwnoYHCsOZBt7M',
    alt: 'Nethras Silks boutique interior',
    span: 'col-span-2 row-span-2',
    label: 'Our Store',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCM1wS3GkukZrCuyV7abegZ7-JDHpGllZBhbSay_8Ak5XOt6rCCdwY1pVV-EiAZOpHIroPvxn3wNYAZ0E8B7yphK8GUiX-CULBiP48tqFHGgaLfGfjteEZbk1T0_yDMfxZ-zJ6Z8L-zdJp-LEdXQ8oeiLuxMt4FFUwTba2WnX0tZO_C3Rgm0EQkvhut7B2xLE4AV_Zz3xJPNdbZG4M2JS0PkNURVIPD_L01g00IBAKzG6h5DclhraiAdv41YtABnpsWCUcJ3KC1n9P',
    alt: 'Golden zari work on silk',
    span: '',
    label: 'Craftsmanship',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaPE8iXbU0560mzAym42_exr-zE4vGgzy_4VdzwDbolqMmBUJdznuqFV2wNpd7wsi1j4wG34jloRXa2yp0E7UuR0Ii2CXcQzU6X9bO6V7raBUidDghWyQgko79rGZ-y_uRhHPA4GdsqxgaWto0aweHLDjhSG0y4jQO7oKk96hij00Gd3ki_VOdrizm7j6Y7CnHu9-0kK06jP-LScJNiUN5Qmht_vzV3ELajlcPrT3p3Gpbc6S2_yAJ0jtAdxE-A9CUab44h9hEcguN',
    alt: 'Silk fabric textures',
    span: '',
    label: 'Textures',
  },
  {
    src: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2574&auto=format&fit=crop',
    alt: 'Beautiful silk saree draping',
    span: '',
    label: 'Elegance',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQ7OxKlXtmCmpFRo1mUnKPAdTabb6Y6GY3QMK6ql-ffcy7bD3ot1vVa9hDEFStPqu-MUxETya9Ng8LJ85MlVUanNyiP9f6fryAr5VN40hFjRGzweVPxpK2UbCcg4l-KAfXdHjQzD53KooTJ0St8V6QIJP-VKINKCWy3kWg-7fGNyeOrmEtw-xQlUGX0zmdYziUA9MhgyXzkYlEWwVSd9lDtT45O5u4r-0VUW3G0abH8ttvaGEckQcCrzjDSCHEBUOCB-rEQNdfiN-g',
    alt: 'Gallery of silk sarees',
    span: '',
    label: 'Gallery',
  },
]

function RealExperience() {
  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="gold-accent-line mx-auto mb-4"></div>
          <h2 className="font-display-lg text-3xl md:text-4xl text-stone-900 mb-3 tracking-tight">The Nethras Experience</h2>
          <p className="text-stone-500 text-sm max-w-md mx-auto">
            Real moments from our store. Authentic over perfect.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-3">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`${img.span} relative overflow-hidden rounded-2xl group cursor-pointer`}
            >
              <img
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src={img.src}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end p-4">
                <span className="text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.instagram.com/nethrassilks"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-rose-900 font-semibold text-sm uppercase tracking-wider hover:text-rose-700 transition-colors group"
          >
            <span className="material-symbols-outlined text-lg">photo_camera</span>
            Follow @nethrassilks on Instagram
            <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default RealExperience
