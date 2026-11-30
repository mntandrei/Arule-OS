
import {Folder, House, Monitor, FileText, Download, Image, Music, Video, HardDrive, ArrowLeft, ArrowRight, ArrowUp, ChevronRight, Search, Plus, LayoutGrid, List, RefreshCw,} from "lucide-react";

const sidebarItems = [
  { id: "home", name: "Home", icon: House },
  { id: "desktop", name: "Desktop", icon: Monitor },
  { id: "documents", name: "Documents", icon: FileText },
  { id: "downloads", name: "Downloads", icon: Download },
  { id: "pictures", name: "Pictures", icon: Image },
  { id: "music", name: "Music", icon: Music },
  { id: "videos", name: "Videos", icon: Video },
  { id: "this-pc", name: "This PC", icon: HardDrive },
];

const folders = [
  { id: "desktop", name: "Desktop" },
  { id: "documents", name: "Documents" },
  { id: "downloads", name: "Downloads" },
  { id: "pictures", name: "Pictures" },
  { id: "music", name: "Music" },
  { id: "videos", name: "Videos" },
];

export default function FileExplorer() {
  return (
    <div className="flex h-full min-h-0 flex-col text-white">
      <nav
        aria-label="File navigation"
        className="flex items-center gap-2 border-b border-white/10 pb-3">

        <button
          type="button"
          aria-label="Go back"
          className="rounded-lg p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white">
          <ArrowLeft size={17} />
        </button>

        <button
          type="button"
          aria-label="Go forward"
          className="rounded-lg p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white">
          <ArrowRight size={17} />
        </button>

        <button
          type="button"
          aria-label="Go up"
          className="rounded-lg p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white">
          <ArrowUp size={17} />
        </button>

        <button
          type="button"
          aria-label="Refresh"
          className="rounded-lg p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white">
          <RefreshCw size={17} />
        </button>

        <div className="flex min-w-0 flex-1 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1">
          <button
            type="button"
            aria-label="This PC"
            className="rounded-md p-1.5 hover:bg-white/10">
            <Monitor size={16} className="text-emerald-400" />
          </button>

          <ChevronRight size={14} className="shrink-0 text-white/40" />

          <button
            type="button"
            className="truncate rounded-md px-2 py-1 text-xs hover:bg-white/10">
            This PC
          </button>
        </div>

        <div className="flex w-40 items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 focus-within:border-emerald-400/50">
          <Search size={16} className="shrink-0 text-white/40" />

          <input
            type="search"
            aria-label="Search files"
            placeholder="Search..."
            className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-white/40"/>
        </div>
      </nav>

      <div className="flex items-center gap-2 border-b border-white/10 py-3">
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs transition-colors hover:bg-white/10 hover:text-emerald-400">
          <Plus size={17} />
          New folder
        </button>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            aria-label="Grid view"
            className="rounded-lg p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-emerald-400">
            <LayoutGrid size={17} />
          </button>

          <button
            type="button"
            aria-label="List view"
            className="rounded-lg p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-emerald-400">
            <List size={17} />
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        <aside className="w-40 shrink-0 overflow-auto border-r border-white/10 py-3 pr-3">
          <nav
            aria-label="Folders"
            className="flex flex-col gap-1">
            {sidebarItems.map(({ id, name, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs text-white/60 transition-colors hover:bg-white/10 hover:text-emerald-400">
                <Icon size={17} className="shrink-0" />

                <span className="truncate">{name}</span>
              </button>
            ))}
          </nav>
        </aside>

        <section
          aria-label="Folder contents"
          className="min-w-0 flex-1 overflow-auto p-5">
          <h2 className="mb-5 text-sm font-medium text-white/80">
            Folders
          </h2>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] gap-3">
            {folders.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                className="group flex flex-col items-center gap-3 rounded-xl border border-transparent bg-white/[0.03] p-4 transition-all duration-200 hover:border-emerald-400/30 hover:bg-emerald-500/5 focus-visible:border-emerald-400" >
                <Folder
                  size={44}
                  strokeWidth={1.4}
                  className="fill-amber-400/20 text-amber-400 transition-transform duration-200 group-hover:scale-110"/>

                <span className="max-w-full truncate text-xs text-white/80">
                  {name}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <footer className="shrink-0 border-t border-white/10 pt-3 text-xs text-white/40">
        {folders.length} items
      </footer>
    </div>
  );
}
