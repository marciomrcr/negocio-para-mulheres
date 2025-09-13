import Image from "next/image";

export function Promocional() {
  return (
    <div className="md:grid md:grid-cols-2 max-w-4xl bg-white mx-4 md:mx-auto rounded-xl shadow-lg">
      <Image
        src="/foto-hero.webp"
        alt="Oferta especial"
        width={448}
        height={320}
        className="hidden md:block w-full max-w-lg rounded-l-xl object-cover"
      />
      <div className="relative flex items-center justify-center">
        <button
          className="absolute top-6 right-6 bg-gray-200 rounded-full p-2.5 hover:bg-gray-300 transition-colors"
          aria-label="Fechar"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13 2 2 13M2 2l11 11"
              stroke="#1F2937"
              strokeOpacity=".7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="max-md:py-20 px-6 md:px-10 text-center">
          <h1 className="text-3xl font-bold">
            <span className="text-blue-600">Não perca</span> nossos
            produtos com desconto.
          </h1>
          <p className="mt-4 text-gray-500">
            Não perca descontos incríveiscompre agora antes que acabem!
          </p>
          <button className="rounded-lg bg-blue-600 text-sm px-14 py-3 mt-4 text-white hover:bg-blue-700 transition-colors">
            Ver produtos
          </button>
          <button className="px-8 py-3 mt-4 text-sm text-gray-800 hover:text-gray-600 transition-colors">
            Não, obrigado, não quero os descontos.
          </button>
        </div>
      </div>
    </div>
  );
}
