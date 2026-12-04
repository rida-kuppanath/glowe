function Footer() {
  return (
    <footer className="bg-[#292725] px-8 py-8 text-center text-white">
      <h2 className="text-xl font-semibold tracking-widest">
        GLOWÉ
      </h2>

      <p className="mt-2 text-sm text-[#D6C8BA]">
        Skincare that brings out your natural glow.
      </p>

      <p className="mt-6 text-xs text-[#A99A8C]">
        © {new Date().getFullYear()} GLOWÉ. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer