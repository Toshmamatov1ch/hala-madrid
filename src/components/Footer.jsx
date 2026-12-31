import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/real.svg";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-transparent text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Yuqori qator: Logotip + Ustunlar */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          {/* Brend */}
          <div className="flex items-center gap-3">
            <img
              src={Logo}
              alt="Real Madrid"
              className="h-9 w-9 object-contain"
            />

            <div>
              <p className="text-sm font-extrabold tracking-wider text-white uppercase">
                Hala Madrid
              </p>
              <p className="text-xs text-slate-400">Madridista Fan Hub</p>
            </div>
          </div>

          {/* Havolalar ustunlari */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-3">
                Sahifalar
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <Link to="/" className="hover:text-white transition">
                    Bosh sahifa
                  </Link>
                </li>
                <li>
                  <Link to="/history" className="hover:text-white transition">
                    Tarix va kuboklar
                  </Link>
                </li>
                <li>
                  <Link to="/players" className="hover:text-white transition">
                    Jamoa tarkibi
                  </Link>
                </li>
                <li>
                  <Link to="/matches" className="hover:text-white transition">
                    Oʻyin markazi
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-3">
                Tarkib
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <Link to="/players" className="hover:text-white transition">
                    Asosiy jamoa
                  </Link>
                </li>
                <li>
                  <Link to="/history" className="hover:text-white transition">
                    Afsonalar
                  </Link>
                </li>
                <li>
                  <Link to="/history" className="hover:text-white transition">
                    Kuboklar muzeyi
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-3">
                Klub
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <Link to="/history" className="hover:text-white transition">
                    Santiago Bernabéu
                  </Link>
                </li>
                <li>
                  <a
                    href="https://www.realmadrid.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition"
                  >
                    Rasmiy sayt
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-3">
                Yordam
              </p>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <Link to="/login" className="hover:text-white transition">
                    Kirish
                  </Link>
                </li>
                <li>
                  <a href="#top" className="hover:text-white transition">
                    Yuqoriga qaytish
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Hamkorlar / Belgilar */}
        <div className="mt-10 pt-8 border-t border-slate-800/60 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold tracking-widest text-slate-500 uppercase">
          <span>Adidas</span>
          <span>Emirates</span>
          <span>BMW</span>
          <span>HP</span>
        </div>

        {/* Pastki mualliflik huquqi */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <p>
            © {currentYear} Hala Madrid Fan Loyihasi. Barcha huquqlar
            himoyalangan.
          </p>
          <p>Norasmiy muxlislar sayti · Real Madrid maʼlumotlari asosida</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
