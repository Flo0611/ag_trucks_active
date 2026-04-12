export default function HeroHeading() {
    return (
        <h1 className="font-condensed font-black uppercase leading-[0.88] tracking-tight mb-7 w-fit text-center">
            <div className={'flex flex-col text-white text-[clamp(58px,7.5vw,96px)]'}>
                <div>Mécanique</div>
                <div>ET</div>
                <div>Dépannage</div>
            </div>
            <span className="block text-accent-light text-[clamp(58px,7.5vw,96px)]">Sur place</span>
        </h1>
    );
}