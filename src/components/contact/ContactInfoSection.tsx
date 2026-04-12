import {Clock, Mail, MapPin, Phone} from "lucide-react";
import ContactInfoItem from "./ContactInfoItem";

const EMAIL = "ag.ta19@hotmail.com";

export default function ContactInfoSection() {
    return (
        <div>
            <h2
                className="text-xl font-bold text-gray-900 mb-6"
                style={{fontFamily: "var(--font-display)"}}
            >
                Coordonnées
            </h2>

            <div className="space-y-5">
                <ContactInfoItem icon={Mail} label="Email">
                    <a
                        href={`mailto:${EMAIL}`}
                        className="text-blue-600 hover:text-blue-800 transition-colors text-sm"
                    >
                        {EMAIL}
                    </a>
                </ContactInfoItem>

                <ContactInfoItem icon={Phone} label="Téléphone">
                    <p className="text-gray-500 text-sm"><a href={`tel:06.71.06.19.87`}
                                                            className="text-blue-600 hover:text-blue-800 transition-colors text-sm">06.71.06.19.87</a>
                    </p>
                </ContactInfoItem>

                <ContactInfoItem icon={MapPin} label="Zone d'intervention">
                    <p className="text-gray-500 text-sm">50 km autour de Brive-la-Gaillarde</p>
                </ContactInfoItem>

                <ContactInfoItem icon={Clock} label="Horaires">
                    <p className="text-gray-500 text-sm">Lundi – Vendredi : 8h – 18h</p>
                    <p className="text-gray-500 text-sm">Samedi : 8h – 12h (sur rendez-vous)</p>
                </ContactInfoItem>
            </div>
        </div>
    );
}
