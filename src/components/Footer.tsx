import {Wrench} from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#111827] text-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2.5 mb-3">
                            <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                                <Wrench className="w-3.5 h-3.5 text-white" strokeWidth={2.5}/>
                            </div>
                            <span className="font-bold text-sm tracking-wide"
                                  style={{fontFamily: "var(--font-display)"}}>
                AG TRUCK ACTIVE
              </span>
                        </div>
                        <p className="text-white/50 text-sm leading-relaxed">
                            Mécanique mobile poids lourds et véhicules particuliers
                        </p>
                        <p className="text-white/50 text-sm mt-1">
                            Rayon d&apos;intervention : 50 km autour de Brive-la-Gaillarde
                        </p>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-sm mb-4 text-white/90 tracking-wide uppercase">
                            Contact
                        </h3>
                        <div className="space-y-2 text-sm text-white/50">
                            <p>
                                Email :{" "}
                                <a
                                    href="mailto:ag.ta19@hotmail.com"
                                    className="text-blue-400 hover:text-blue-300 transition-colors"
                                >
                                    ag.ta19@hotmail.com
                                </a>
                            </p>
                            <p>Téléphone : <a href={`tel:06.71.06.19.87`}
                                              className="text-blue-400 hover:text-blue-300 transition-colors">06.71.06.19.87</a>
                            </p>
                        </div>
                    </div>

                    {/* Légal */}
                    <div>
                        <h3 className="font-semibold text-sm mb-4 text-white/90 tracking-wide uppercase">
                            Informations légales
                        </h3>
                        {/*<ul className="space-y-2 text-sm">*/}
                        {/*    <li>*/}
                        {/*        <Link*/}
                        {/*            href="/mentions-legales"*/}
                        {/*            className="text-white/50 hover:text-white/80 transition-colors"*/}
                        {/*        >*/}
                        {/*            Mentions légales*/}
                        {/*        </Link>*/}
                        {/*    </li>*/}
                        {/*    <li>*/}
                        {/*        <Link*/}
                        {/*            href="/cgv"*/}
                        {/*            className="text-white/50 hover:text-white/80 transition-colors"*/}
                        {/*        >*/}
                        {/*            Conditions générales de vente*/}
                        {/*        </Link>*/}
                        {/*    </li>*/}
                        {/*</ul>*/}
                    </div>
                </div>

                <div className="border-t border-white/10 mt-10 pt-6 text-center text-white/30 text-xs">
                    © {new Date().getFullYear()} AG TRUCK ACTIVE – Tous droits réservés
                </div>
            </div>
        </footer>
    );
}
