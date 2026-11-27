// Shared building blocks of the account area (server/client safe, no hooks).
import Link from 'next/link'

// Page title with the small green accent rule used on the other redesigned pages
export const PageHeader = ({ title, as: Tag = 'h1', ...rest }) => (
  <header className="mb-8">
    <Tag className="text-2xl font-semibold leading-9 tracking-tight text-white" {...rest}>
      {title}
    </Tag>
    <div className="mt-3 h-0.5 w-10 bg-[#8BBB92]" aria-hidden="true" />
  </header>
)

// "label | fields" row, rows are separated by hairlines. Wrap several in <FormSections>.
export const FormSections = ({ children }) => (
  <div className="divide-y divide-white/10 border-y border-white/10">{children}</div>
)

// Inputs inside use the same 48px rounded-xl look as the rest of the site
// (InputAreaTwo is shared with the login pages, so it is restyled from here instead)
const fieldLook =
  '[&_input]:h-12 [&_input]:rounded-xl [&_input]:bg-white/[0.04]! [&_input]:pl-5 [&_input:last-child]:pr-5 [&_input:not(:last-child)]:pr-12 [&_input]:text-base [&_input]:duration-200 sm:[&_input]:text-sm [&_input:read-only]:text-gray-400 [&_input:read-only]:opacity-100 [&_input:focus-visible]:ring-2'

export const FormSection = ({ title, hint, children }) => (
  <section className="grid gap-5 py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
    <div>
      <h2 className="text-sm font-medium leading-6 text-gray-300">{title}</h2>
      {hint && <p className="mt-1 text-xs leading-5 text-gray-400">{hint}</p>}
    </div>
    <div className={`min-w-0 ${fieldLook}`}>{children}</div>
  </section>
)

// Two-column grid of fields (single column on phones)
export const FieldGrid = ({ children }) => (
  <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">{children}</div>
)

// Button row: text link on the left, primary action (children) on the right
export const FormActions = ({ backHref, backLabel, children }) => (
  <div className="flex items-center justify-between gap-4 pt-6">
    {backHref ? (
      <Link
        href={backHref}
        className="text-sm text-gray-400 underline-offset-4 transition-colors hover:text-white hover:underline"
      >
        {backLabel}
      </Link>
    ) : (
      <span />
    )}
    {children}
  </div>
)
