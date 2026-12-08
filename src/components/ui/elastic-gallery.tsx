import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface ElasticItemProps {
  id: string
  title: string
  category: string
  src: string
  alt: string
}

const items: ElasticItemProps[] = [
  {
    id: "01",
    title: "Neon Cyber",
    category: "Photography",
    src: "https://cdn.21st.dev/assets/mirror/5d/5d6e8915544702407b6392e9773d77bade1c555a3e6a299510bc1cd8204a62b8.jpg",
    alt: "Neon lights",
  },
  {
    id: "02",
    title: "Urban Brutalism",
    category: "Architecture",
    src: "https://cdn.21st.dev/assets/mirror/19/19bb6becb68b7c874c3791ffb234936e931771441065665663c0fb106224311f.jpg",
    alt: "Brutalist architecture",
  },
  {
    id: "03",
    title: "Abstract Fluid",
    category: "Design",
    src: "https://cdn.21st.dev/assets/mirror/aa/aa803f534e92f6e1bffc791cda7e30748f775a39498f12a9828eb92deb5c6184.jpg",
    alt: "Abstract fluid art",
  },
  {
    id: "04",
    title: "Silent Nature",
    category: "Landscape",
    src: "https://cdn.21st.dev/assets/mirror/71/71440bc0d5ed35f57b44bf08642e908cae075251ea59cda4d590ec2852354659.jpg",
    alt: "Misty forest",
  },
  {
    id: "05",
    title: "Future Tech",
    category: "Innovation",
    src: "https://cdn.21st.dev/assets/mirror/f2/f25c373ae65890570d2cdbf057e3d999a5e7313a5aa34a9a7329f670d56b32da.jpg",
    alt: "Futuristic technology",
  },
]

function ElasticGallery() {
  const [activeId, setActiveId] = useState<string | null>("03")

  return (
    <section className="w-full py-12 md:py-24" aria-label="Featured projects">
      <div className="mx-auto flex h-[500px] w-full max-w-6xl flex-col gap-2 px-4 md:h-[600px] md:flex-row md:gap-4">
        {items.map((item) => {
          const isActive = activeId === item.id

          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              aria-label={`${item.title}, ${item.category}`}
              onMouseEnter={() => setActiveId(item.id)}
              onFocus={() => setActiveId(item.id)}
              onClick={() => setActiveId(item.id)}
              className={cn(
                "relative min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 text-left dark:border-neutral-800",
                "transition-[flex,filter] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
                isActive ? "flex-[4] brightness-100" : "flex-[1] brightness-50 hover:brightness-75",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              )}
            >
              <img
                src={item.src}
                alt={item.alt}
                className={cn(
                  "absolute inset-0 h-full w-full object-cover transition-transform duration-1000",
                  isActive ? "scale-100" : "scale-110",
                )}
              />
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500",
                  isActive ? "opacity-100" : "opacity-0",
                )}
              />

              <div className="pointer-events-none absolute inset-0 flex h-full flex-col justify-end p-4 md:p-8">
                <div
                  className={cn(
                    "flex flex-col gap-2 transition-all duration-500",
                    isActive ? "translate-y-0 opacity-100 delay-200" : "translate-y-12 opacity-0",
                  )}
                >
                  <span className="w-fit rounded-full border border-white/30 bg-white/10 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-md md:px-3 md:text-xs">
                    {item.category}
                  </span>
                  <h3 className="text-2xl font-black uppercase leading-none text-white md:text-5xl">
                    {item.title}
                  </h3>
                  <span className="mt-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/80 md:mt-4 md:text-sm">
                    Employ <ArrowUpRight aria-hidden="true" className="h-3 w-3 md:h-4 md:w-4" />
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-4 left-1/2 -translate-x-1/2 transition-all duration-500 md:bottom-8",
                    isActive ? "scale-50 opacity-0" : "opacity-100 delay-500",
                  )}
                >
                  <span className="hidden whitespace-nowrap text-xl font-bold uppercase tracking-widest text-white [writing-mode:vertical-rl] md:block">
                    {item.title}
                  </span>
                  <span className="block text-xs font-bold text-white md:hidden">{item.id}</span>
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export { ElasticGallery }
