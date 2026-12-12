import Image from 'next/image';
import { Tech } from '../types/type';

const TechPill = ({ tech, hidden }: { tech: Tech; hidden?: boolean }) => {
  return (
    <div className="pr-3">
      <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm whitespace-nowrap text-white/80 transition-colors duration-300 hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white">
        {tech.icon ? (
          <Image
            src={tech.icon}
            alt=""
            width={20}
            height={20}
            className="size-5"
          />
        ) : (
          <span className="text-black-100 grid size-5 place-items-center rounded-md bg-linear-to-br from-violet-300 to-sky-300 text-[9px] font-bold">
            {tech.mono}
          </span>
        )}
        {tech.name}
      </span>
    </div>
  );
};
export default TechPill;
