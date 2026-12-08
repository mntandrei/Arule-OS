import {Folder, House, Monitor, FileText, Download, Image, Music, Video, HardDrive, ArrowLeft, ArrowRight, ArrowUp, ChevronRight, Search, Plus, LayoutGrid, List, RefreshCw} from "lucide-react";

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
    <div className="os-themed flex h-full min-h-0 flex-col text-[color:var(--os-text)]">

      <nav
        aria-label="File navigation"
        className="flex flex-wrap items-center gap-2 border-b border-[color:var(--os-border)] pb-3">
        <button
          type="button"
          aria-label="Go back"
          className="rounded-lg p-2 text-[color:var(--os-muted)] transition-colors hover:bg-[var(--os-accent-soft)] hover:text-[color:var(--os-accent)]">
          <ArrowLeft size={17} />
        </button>

        <button
          type="button"
          aria-label="Go forward"
          className="rounded-lg p-2 text-[color:var(--os-muted)] transition-colors hover:bg-[var(--os-accent-soft)] hover:text-[color:var(--os-accent)]">
          <ArrowRight size={17} />
        </button>

        <button
          type="button"
          aria-label="Go up"
          className="rounded-lg p-2 text-[color:var(--os-muted)] transition-colors hover:bg-[var(--os-accent-soft)] hover:text-[color:var(--os-accent)]">
          <ArrowUp size={17} />
        </button>

        <button
          type="button"
          aria-label="Refresh"
          className="rounded-lg p-2 text-[color:var(--os-muted)] transition-colors hover:bg-[var(--os-accent-soft)] hover:text-[color:var(--os-accent)]">
          <RefreshCw size={17} />
        </button>

        <div className="flex min-w-24 flex-1 items-center gap-1 rounded-xl border border-[color:var(--os-border)] bg-[var(--os-hover)] px-2 py-1">

          <button
            type="button"
            aria-label="This PC"
            className="shrink-0 rounded-lg p-1.5 transition-colors hover:bg-[var(--os-accent-soft)]">
            <Monitor
              size={16}
              className="text-[color:var(--os-accent)]"/>
          </button>

          <ChevronRight
            size={14}
            className="shrink-0 text-[color:var(--os-muted)]"/>

          <button
            type="button"
            className="truncate rounded-lg px-2 py-1 text-xs transition-colors hover:bg-[var(--os-accent-soft)] hover:text-[color:var(--os-accent)]">
            This PC
          </button>

        </div>

        <div className="flex min-w-24 flex-1 items-center gap-2 rounded-xl border border-[color:var(--os-border)] bg-[var(--os-hover)] px-3 py-2 transition-colors focus-within:border-[color:var(--os-accent)]">

          <Search
            size={16}
            className="shrink-0 text-[color:var(--os-muted)]"/>

          <input
            type="search"
            aria-label="Search files"
            placeholder="Search..."
            className="w-0 min-w-0 flex-1 bg-transparent text-xs text-[color:var(--os-text)] outline-none placeholder:text-[color:var(--os-muted)]"
          />

        </div>
      </nav>

      <div className="flex items-center gap-2 border-b border-[color:var(--os-border)] py-3">

        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs transition-colors hover:bg-[var(--os-accent-soft)] hover:text-[color:var(--os-accent)]">
          <Plus size={17} />
          New folder
        </button>

        <div className="ml-auto flex items-center gap-1">

          <button
            type="button"
            aria-label="Grid view"
            className="rounded-lg p-2 text-[color:var(--os-muted)] transition-colors hover:bg-[var(--os-accent-soft)] hover:text-[color:var(--os-accent)]">
            <LayoutGrid size={17} />
          </button>

          <button
            type="button"
            aria-label="List view"
            className="rounded-lg p-2 text-[color:var(--os-muted)] transition-colors hover:bg-[var(--os-accent-soft)] hover:text-[color:var(--os-accent)]">
            <List size={17} />
          </button>

        </div>
      </div>

      <div className="flex min-h-0 flex-1">

        <aside className="w-40 shrink-0 overflow-auto border-r border-[color:var(--os-border)] py-3 pr-3">

          <nav
            aria-label="Folders"
            className="flex flex-col gap-1">
            {sidebarItems.map(({ id, name, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left text-xs text-[color:var(--os-muted)] transition-all duration-200 hover:border-[color:var(--os-accent-border)] hover:bg-[var(--os-accent-soft)] hover:text-[color:var(--os-accent)] focus-visible:border-[color:var(--os-accent)]">
                <Icon size={17} className="shrink-0" />

                <span className="truncate">
                  {name}
                </span>
              </button>
            ))}
          </nav>

        </aside>

        <section
          aria-label="Folder contents"
          className="min-w-0 flex-1 overflow-auto p-5">
          <div className="mb-5 flex items-center justify-between gap-2">

            <h2 className="text-sm font-semibold">
              Folders
            </h2>

            <span className="text-[11px] text-[color:var(--os-muted)]">
              {folders.length} folders
            </span>

          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,100px),1fr))] gap-3">

            {folders.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                className="group flex min-w-0 cursor-pointer flex-col items-center gap-3 rounded-2xl border border-transparent bg-[var(--os-hover)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[color:var(--os-accent-border)] hover:bg-[var(--os-accent-soft)] hover:shadow-[0_4px_20px_var(--os-accent-soft)] focus-visible:border-[color:var(--os-accent)] focus-visible:outline-2 focus-visible:outline-[var(--os-accent)] active:scale-95 motion-reduce:transition-none motion-reduce:transform-none">
                <Folder
                  size={44}
                  strokeWidth={1.4}
                  className="fill-amber-400/20 text-amber-500 transition-all duration-200 group-hover:scale-110 group-hover:fill-[var(--os-accent-soft)] group-hover:text-[color:var(--os-accent)] group-focus-visible:text-[color:var(--os-accent)] motion-reduce:transition-none motion-reduce:transform-none"/>

                <span className="max-w-full truncate text-xs font-medium text-[color:var(--os-text)] transition-colors group-hover:text-[color:var(--os-accent)]">
                  {name}
                </span>

              </button>
            ))}

          </div>
        </section>

      </div>

      <footer className="flex shrink-0 items-center justify-between border-t border-[color:var(--os-border)] pt-3 text-xs text-[color:var(--os-muted)]">

        <span>{folders.length} items</span>

        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--os-accent)]" />
          This PC
        </span>

      </footer>

    </div>
  );
}