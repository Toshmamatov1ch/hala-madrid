import React from "react";
import Real from "../assets/realplayers.png";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="relative left-1/2 isolate mb-20 flex min-h-137.5 w-screen -translate-x-1/2 items-center bg-[#0b1630]">
      {/* O'ng tomondagi rasm */}
      <div className="absolute inset-0 -z-10 md:left-[35%]">
        <img
          src={Real}
          alt="Real Madrid o'yinchilari"
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#0b1630] via-[#0b1630]/30 to-transparent" />
        <div className="absolute inset-0 bg-[#0b1630]/60 md:hidden" />
      </div>

      {/* Chap tomondagi oltin yog'du */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_0%,rgba(212,175,80,0.3),transparent_45%)]" />

      {/* Matn va tugmalar */}
      <div className="mx-auto w-full max-w-7xl px-8 py-16">
        <h1 className="mb-6 text-4xl font-bold uppercase leading-tight text-white md:text-5xl">
          Qirolik klubi — <br />
          Real Madrid klubi <br />
        </h1>

        <p className="mb-8 max-w-md text-lg text-gray-400">
          Bernabeu hayajonini his qiling: keyingi o'yin, sevimli futbolchilar va
          buyuk tarix bir joyda. 15 marta Yevropa cho'qqisida. Bu shon-shuhrat
          ortidagi hikoyalarni kashf eting. Siz shunchaki muxlismisiz yoki
          haqiqiy madridist? Klub dunyosiga sho'ng'ing va bilib oling!
        </p>

        <div className="flex flex-wrap gap-4">
          <Link to={"/players"}>
            <button className="cursor-pointer rounded-lg bg-[#d9b252] px-6 py-3 font-medium text-[#0b1630] hover:bg-[#e8c56a]">
              Jamoa tarkibi
            </button>
          </Link>
          <Link to={"/history"}>
            <button className="cursor-pointer rounded-lg border border-slate-600 px-6 py-3 font-medium text-gray-200 hover:bg-white/10">
              Klub tarixi
            </button>
          </Link>
        </div>
      </div>

      {/* Pastdagi keyingi o'yin kartasi */}
      <div className="absolute bottom-0 left-1/2 flex w-[90%] max-w-xl -translate-x-1/2 translate-y-1/2 items-center justify-between gap-4 rounded-xl border border-slate-600 bg-[#111a2e]/95 px-6 py-4 shadow-xl">
        <span className="text-2xl">⚽</span>
        <p className="flex-1 text-gray-300">
          Next Match: Real Madrid vs Atletico Madrid
        </p>
        <button className="cursor-pointer rounded-md bg-[#d9b252] px-4 py-2 text-sm font-medium text-[#0b1630]">
          Match Center
        </button>
      </div>
    </section>
  );
}

export default Home;
