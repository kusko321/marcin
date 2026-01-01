import Link from 'next/link'

export default async  function test() {
    const data = await fetch('https://api.nbp.pl/api/exchangerates/rates/A/eur?format=json')
    const post = await data.json()
    return (

      <div className="flex flex-col items-center justify-center font-sans py-8  font-sans text-4xl font-black">
          <div className="flex flex-col font-sans py-8  font-sans text-4xl font-black "> 1 Urządzenie
              <div className="flex w-full max-md:flex-col text-2xl font-lg py-5">
                <div className="flex flex-col max-w-max bg-zinc-900 rounded-2xl p-1 m-1 w-1/4 max-md:w-full">1 Miesąc
                    <div className="text-xs font-light py-1 mt-2 ">
                        <p className="mb-3 ">Ponad 60 000 Kanałów teelwizyjnych na żywo</p>
                        <p className="mb-3 ">Ponad 120 000 filmów i seriali</p>
                        <p className="mb-3 ">Jakość 8k, 4k, UHD, FHD, HD Kanały</p>
                        <p className="mb-3 ">Program telewizyjny (EPG)</p>
                        <p className="mb-3 ">Wspracie dla wszystkich urządzeń</p>
                        <p className="mb-3 ">Całodobowa wsparcie chat na żywo</p>

                        <p className="mt-6 text-lg">Cena: 20 Euro</p>
                        <p className="text-gray-500">Przy kursie z dzis  {(post.rates[0].mid * 20).toFixed(2)} PLN</p>
                        <Link href="https://www.facebook.com/groups/1190770739817741" target="_blank">
                            <button className="bg-emerald-700 shadow-lg shadow-emerald-700/20 rounded-4xl p-2 mt-5 text-xs w-full">Zakup</button>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col max-w-max bg-zinc-900 rounded-2xl p-1 m-1 w-1/4 max-md:w-full">3 Miesące
                    <div className="text-xs font-light py-1 mt-2 ">
                        <p className="mb-3 ">Ponad 60 000 Kanałów teelwizyjnych na żywo</p>
                        <p className="mb-3 ">Ponad 120 000 filmów i seriali</p>
                        <p className="mb-3 ">Jakość 8k, 4k, UHD, FHD, HD Kanały</p>
                        <p className="mb-3 ">Program telewizyjny (EPG)</p>
                        <p className="mb-3">Wspracie dla wszystkich urządzeń</p>
                        <p className="mb-3">Całodobowa wsparcie chat na żywo</p>
                         <p className="mt-6 text-lg">Cena: 55 Euro</p>
                        <p className="text-gray-500">Przy kursie z dzis  {(post.rates[0].mid * 55).toFixed(2)} PLN</p>
                        <Link href="https://www.facebook.com/groups/1190770739817741" target="_blank">
                            <button className="bg-emerald-700 shadow-lg shadow-emerald-700/20 rounded-4xl p-2 mt-5 text-xs w-full">Zakup</button>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col max-w-max bg-zinc-900 rounded-2xl p-1 m-1 w-1/4 max-md:w-full">6 Miesące
                    <div className="text-xs font-light py-1 mt-2 ">
                        <p className="mb-3 ">Ponad 60 000 Kanałów teelwizyjnych na żywo</p>
                        <p className="mb-3 ">Ponad 120 000 filmów i seriali</p>
                        <p className="mb-3 ">Jakość 8k, 4k, UHD, FHD, HD Kanały</p>
                        <p className="mb-3 ">Program telewizyjny (EPG)</p>
                        <p className="mb-3">Wspracie dla wszystkich urządzeń</p>
                        <p className="mb-3">Całodobowa wsparcie chat na żywo</p>
                        <p className="mt-6 text-lg">Cena: 65 Euro</p>
                        <p className="text-gray-500">Przy kursie z dzis  {(post.rates[0].mid * 65).toFixed(2)} PLN</p>
                        <Link href="https://www.facebook.com/groups/1190770739817741" target="_blank">
                            <button className="bg-emerald-700 shadow-lg shadow-emerald-700/20 rounded-4xl p-2 mt-5 text-xs w-full">Zakup</button>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col max-w-max bg-zinc-900 rounded-2xl p-1 m-1 w-1/4 max-md:w-full">12 Miesące
                    <div className="text-xs font-light py-1 mt-2 ">
                        <p className="mb-3 ">Ponad 60 000 Kanałów teelwizyjnych na żywo</p>
                        <p className="mb-3 ">Ponad 120 000 filmów i seriali</p>
                        <p className="mb-3 ">Jakość 8k, 4k, UHD, FHD, HD Kanały</p>
                        <p className="mb-3 ">Program telewizyjny (EPG)</p>
                        <p className="mb-3">Wspracie dla wszystkich urządzeń</p>
                        <p className="mb-3">Całodobowa wsparcie chat na żywo</p>
                         <p className="mt-6 text-lg">Cena: 120 Euro</p>
                        <p className="text-gray-500">Przy kursie z dzis  {(post.rates[0].mid * 120).toFixed(2)} PLN</p>
                        <Link href="https://www.facebook.com/groups/1190770739817741" target="_blank">
                            <button className="bg-emerald-700 shadow-lg shadow-emerald-700/20 rounded-4xl p-2 mt-5 text-xs w-full">Zakup</button>
                        </Link>
                    </div>
                </div>
              </div>
          </div>
          <div className="flex flex-col font-sans py-8 max-md:flex-col font-sans text-4xl font-black "> 2 Urządzenia
              <div className="flex md:flex-col sm:flex-col w-full text-2xl font-lg py-5">
                <div className="flex flex-col max-w-max bg-zinc-900 rounded-2xl p-1 m-1 w-1/4 max-md:w-full">1 Miesąc
                    <div className="text-xs font-light py-1 mt-2 ">
                        <p className="mb-3 ">Ponad 60 000 Kanałów teelwizyjnych na żywo</p>
                        <p className="mb-3 ">Ponad 120 000 filmów i seriali</p>
                        <p className="mb-3 ">Jakość 8k, 4k, UHD, FHD, HD Kanały</p>
                        <p className="mb-3 ">Program telewizyjny (EPG)</p>
                        <p className="mb-3 ">Wspracie dla wszystkich urządzeń</p>
                        <p className="mb-3 ">Całodobowa wsparcie chat na żywo</p>

                        <p className="mt-6 text-lg">Cena: 35 Euro</p>
                        <p className="text-gray-500">Przy kursie z dzis  {(post.rates[0].mid * 35).toFixed(2)} PLN</p>
                        <Link href="https://www.facebook.com/groups/1190770739817741" target="_blank">
                            <button className="bg-blue-600 shadow-lg shadow-blue-600/20 rounded-4xl p-2 mt-5 text-xs w-full">Zakup</button>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col max-w-max bg-zinc-900 rounded-2xl p-1 m-1 w-1/4 max-md:w-full">3 Miesące
                    <div className="text-xs font-light py-1 mt-2 ">
                        <p className="mb-3 ">Ponad 60 000 Kanałów teelwizyjnych na żywo</p>
                        <p className="mb-3 ">Ponad 120 000 filmów i seriali</p>
                        <p className="mb-3 ">Jakość 8k, 4k, UHD, FHD, HD Kanały</p>
                        <p className="mb-3 ">Program telewizyjny (EPG)</p>
                        <p className="mb-3">Wspracie dla wszystkich urządzeń</p>
                        <p className="mb-3">Całodobowa wsparcie chat na żywo</p>
                         <p className="mt-6 text-lg">Cena: 75 Euro</p>
                        <p className="text-gray-500">Przy kursie z dzis  {(post.rates[0].mid * 75).toFixed(2)} PLN</p>
                        <Link href="https://www.facebook.com/groups/1190770739817741" target="_blank">
                            <button className="bg-blue-600 shadow-lg shadow-blue-600/20bg-blue-600 shadow-lg shadow-blue-600/20 rounded-4xl p-2 mt-5 text-xs w-full">Zakup</button>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col max-w-max bg-zinc-900 rounded-2xl p-1 m-1 w-1/4 max-md:w-full">6 Miesące
                    <div className="text-xs font-light py-1 mt-2 ">
                        <p className="mb-3 ">Ponad 60 000 Kanałów teelwizyjnych na żywo</p>
                        <p className="mb-3 ">Ponad 120 000 filmów i seriali</p>
                        <p className="mb-3 ">Jakość 8k, 4k, UHD, FHD, HD Kanały</p>
                        <p className="mb-3 ">Program telewizyjny (EPG)</p>
                        <p className="mb-3">Wspracie dla wszystkich urządzeń</p>
                        <p className="mb-3">Całodobowa wsparcie chat na żywo</p>
                        <p className="mt-6 text-lg">Cena: 105 Euro</p>
                        <p className="text-gray-500">Przy kursie z dzis  {(post.rates[0].mid * 105).toFixed(2)} PLN</p>
                        <Link href="https://www.facebook.com/groups/1190770739817741" target="_blank">
                            <button className="bg-blue-600 shadow-lg shadow-blue-600/20 rounded-4xl p-2 mt-5 text-xs w-full">Zakup</button>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col max-w-max bg-zinc-900 rounded-2xl p-1 m-1 w-1/4 max-md:w-full">12 Miesące
                    <div className="text-xs font-light py-1 mt-2 ">
                        <p className="mb-3 ">Ponad 60 000 Kanałów teelwizyjnych na żywo</p>
                        <p className="mb-3 ">Ponad 120 000 filmów i seriali</p>
                        <p className="mb-3 ">Jakość 8k, 4k, UHD, FHD, HD Kanały</p>
                        <p className="mb-3 ">Program telewizyjny (EPG)</p>
                        <p className="mb-3">Wspracie dla wszystkich urządzeń</p>
                        <p className="mb-3">Całodobowa wsparcie chat na żywo</p>
                         <p className="mt-6 text-lg">Cena: 150 Euro</p>
                        <p className="text-gray-500">Przy kursie z dzis  {(post.rates[0].mid * 150).toFixed(2)} PLN</p>
                        <Link href="https://www.facebook.com/groups/1190770739817741" target="_blank">
                            <button className="bg-blue-600 shadow-lg shadow-blue-600/20 rounded-4xl p-2 mt-5 text-xs w-full">Zakup</button>
                        </Link>
                    </div>
                </div>
              </div>
          </div>
          <div className="flex flex-col font-sans py-8 max-md:flex-col font-sans text-4xl font-black "> 3 Urządzenia
              <div className="flex md:flex-col sm:flex-col text-2xl font-lg py-5" >
                <div className="flex flex-col max-w-max bg-zinc-900 rounded-2xl p-1 m-1 w-1/4 max-md:w-full">1 Miesąc
                    <div className="text-xs font-light py-1 mt-2 ">
                        <p className="mb-3 ">Ponad 60 000 Kanałów teelwizyjnych na żywo</p>
                        <p className="mb-3 ">Ponad 120 000 filmów i seriali</p>
                        <p className="mb-3 ">Jakość 8k, 4k, UHD, FHD, HD Kanały</p>
                        <p className="mb-3 ">Program telewizyjny (EPG)</p>
                        <p className="mb-3 ">Wspracie dla wszystkich urządzeń</p>
                        <p className="mb-3 ">Całodobowa wsparcie chat na żywo</p>

                        <p className="mt-6 text-lg">Cena: 50 Euro</p>
                        <p className="text-gray-500">Przy kursie z dzis  {(post.rates[0].mid * 50).toFixed(2)} PLN</p>
                        <Link href="https://www.facebook.com/groups/1190770739817741" target="_blank">
                            <button className="bg-amber-600 shadow-lg shadow-amber-600/20  rounded-4xl p-2 mt-5 text-xs w-full ">Zakup</button>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col max-w-max bg-zinc-900 rounded-2xl p-1 m-1 w-1/4 max-md:w-full">3 Miesące
                    <div className="text-xs font-light py-1 mt-2 ">
                        <p className="mb-3 ">Ponad 60 000 Kanałów teelwizyjnych na żywo</p>
                        <p className="mb-3 ">Ponad 120 000 filmów i seriali</p>
                        <p className="mb-3 ">Jakość 8k, 4k, UHD, FHD, HD Kanały</p>
                        <p className="mb-3 ">Program telewizyjny (EPG)</p>
                        <p className="mb-3">Wspracie dla wszystkich urządzeń</p>
                        <p className="mb-3">Całodobowa wsparcie chat na żywo</p>
                         <p className="mt-6 text-lg">Cena: 100 Euro</p>
                        <p className="text-gray-500">Przy kursie z dzis  {(post.rates[0].mid * 100).toFixed(2)} PLN</p>
                        <Link href="https://www.facebook.com/groups/1190770739817741" target="_blank">
                            <button className="bg-amber-600 shadow-lg shadow-amber-600/20  shadow-lg rounded-4xl p-2 mt-5 text-xs w-full">Zakup</button>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col max-w-max bg-zinc-900 rounded-2xl p-1 m-1 w-1/4 max-md:w-full">6 Miesące
                    <div className="text-xs font-light py-1 mt-2 ">
                        <p className="mb-3 ">Ponad 60 000 Kanałów teelwizyjnych na żywo</p>
                        <p className="mb-3 ">Ponad 120 000 filmów i seriali</p>
                        <p className="mb-3 ">Jakość 8k, 4k, UHD, FHD, HD Kanały</p>
                        <p className="mb-3 ">Program telewizyjny (EPG)</p>
                        <p className="mb-3">Wspracie dla wszystkich urządzeń</p>
                        <p className="mb-3">Całodobowa wsparcie chat na żywo</p>
                        <p className="mt-6 text-lg">Cena: 120 Euro</p>
                        <p className="text-gray-500">Przy kursie z dzis  {(post.rates[0].mid * 120).toFixed(2)} PLN</p>
                        <Link href="https://www.facebook.com/groups/1190770739817741" target="_blank">
                            <button className="bg-amber-600 shadow-lg shadow-amber-600/20  rounded-4xl p-2 mt-5 text-xs w-full">Zakup</button>
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col max-w-max bg-zinc-900 rounded-2xl p-1 m-1 w-1/4 max-md:w-full">12 Miesące
                    <div className="text-xs font-light py-1 mt-2 ">
                        <p className="mb-3 ">Ponad 60 000 Kanałów teelwizyjnych na żywo</p>
                        <p className="mb-3 ">Ponad 120 000 filmów i seriali</p>
                        <p className="mb-3 ">Jakość 8k, 4k, UHD, FHD, HD Kanały</p>
                        <p className="mb-3 ">Program telewizyjny (EPG)</p>
                        <p className="mb-3">Wspracie dla wszystkich urządzeń</p>
                        <p className="mb-3">Całodobowa wsparcie chat na żywo</p>
                         <p className="mt-6 text-lg">Cena: 180 Euro</p>
                        <p className="text-gray-500">Przy kursie z dzis  {(post.rates[0].mid * 180).toFixed(2)} PLN</p>
                        <Link href="https://www.facebook.com/groups/1190770739817741" target="_blank">
                            <button className="bg-amber-600 shadow-lg shadow-amber-600/20 rounded-4xl p-2 mt-5 text-xs w-full">Zakup</button>
                        </Link>
                    </div>
                </div>
              </div>
          </div>

      </div>
  );
}