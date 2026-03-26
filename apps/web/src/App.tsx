import * as React from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import {
  ArrowRightIcon,
  ArrowUpDownIcon,
  BellIcon,
  BookOpenIcon,
  CommandIcon,
  CreditCardIcon,
  GalleryHorizontalEndIcon,
  GripIcon,
  HomeIcon,
  LayoutTemplateIcon,
  Layers3Icon,
  LifeBuoyIcon,
  MailIcon,
  MoonIcon,
  PackageIcon,
  PanelLeftCloseIcon,
  SearchIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  SparklesIcon,
  SunIcon,
  TablePropertiesIcon,
  TrendingUpIcon,
  UsersIcon,
  ZapIcon,
} from "lucide-react"
import { HashRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom"
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
} from "recharts"
import { toast } from "sonner"

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@workspace/ui/components/alert-dialog"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@workspace/ui/components/breadcrumb"
import { Button, buttonVariants } from "@workspace/ui/components/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@workspace/ui/components/button-group"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@workspace/ui/components/chart"
import { Checkbox } from "@workspace/ui/components/checkbox"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxValue,
  useComboboxAnchor,
} from "@workspace/ui/components/combobox"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@workspace/ui/components/command"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@workspace/ui/components/context-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@workspace/ui/components/drawer"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/empty"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@workspace/ui/components/field"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@workspace/ui/components/hover-card"
import { Input } from "@workspace/ui/components/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupTextarea,
  InputGroupText,
} from "@workspace/ui/components/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@workspace/ui/components/input-otp"
import { Kbd, KbdGroup } from "@workspace/ui/components/kbd"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@workspace/ui/components/pagination"
import { Progress } from "@workspace/ui/components/progress"
import { RadioGroup, RadioGroupItem } from "@workspace/ui/components/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import { Separator } from "@workspace/ui/components/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@workspace/ui/components/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@workspace/ui/components/sidebar"
import { Toaster } from "@workspace/ui/components/sonner"
import { Spinner } from "@workspace/ui/components/spinner"
import { Switch } from "@workspace/ui/components/switch"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs"
import { Textarea } from "@workspace/ui/components/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@workspace/ui/components/tooltip"
import { cn } from "@workspace/ui/lib/utils"

import { useTheme } from "@/components/theme-provider"

type PageDefinition = {
  path: string
  label: string
  description: string
  icon: React.ComponentType<React.ComponentProps<"svg">>
}

type InvoiceRow = {
  customer: string
  team: string
  plan: string
  amount: string
  status: "Paid" | "Due" | "Draft"
}

const pages: PageDefinition[] = [
  {
    path: "/foundations",
    label: "Foundations",
    description: "Typography, buttons, badges, avatars, alerts, and navigation UI.",
    icon: SparklesIcon,
  },
  {
    path: "/forms",
    label: "Forms",
    description: "Inputs, selectors, OTP, payment fields, switches, and choices.",
    icon: CreditCardIcon,
  },
  {
    path: "/overlays",
    label: "Overlays",
    description: "Dialogs, sheets, drawers, command menus, tooltips, and toasts.",
    icon: Layers3Icon,
  },
  {
    path: "/display",
    label: "Display",
    description: "Cards, carousel, chart, empty states, progress bars, and spinners.",
    icon: GalleryHorizontalEndIcon,
  },
  {
    path: "/tables",
    label: "Tables",
    description: "Pagination, classic tables, comparison tables, and a sortable data table.",
    icon: TablePropertiesIcon,
  },
  {
    path: "/sidebar",
    label: "Sidebar",
    description: "A focused page for the app shell and supporting navigation patterns.",
    icon: LayoutTemplateIcon,
  },
]

const frameworks = ["React", "Vue", "Svelte", "Angular", "Solid", "Astro"] as const

const destinations = [
  { value: "barcelona", label: "Barcelona", group: "Europe" },
  { value: "porto", label: "Porto", group: "Europe" },
  { value: "seoul", label: "Seoul", group: "Asia" },
  { value: "tokyo", label: "Tokyo", group: "Asia" },
  { value: "buenos-aires", label: "Buenos Aires", group: "South America" },
] as const

const comparisonRows = [
  { name: "Starter", editors: "3", support: "Community", analytics: "Basic", price: "$19" },
  { name: "Growth", editors: "10", support: "Priority", analytics: "Advanced", price: "$49" },
  { name: "Scale", editors: "Unlimited", support: "Dedicated", analytics: "Custom", price: "$129" },
]

const invoiceRows: InvoiceRow[] = [
  { customer: "Northstar Labs", team: "Growth", plan: "Scale", amount: "$1,240", status: "Paid" },
  { customer: "Juniper Studio", team: "Marketing", plan: "Growth", amount: "$820", status: "Due" },
  { customer: "Orbit Mobile", team: "Product", plan: "Starter", amount: "$240", status: "Draft" },
  { customer: "Signal Forge", team: "Operations", plan: "Growth", amount: "$560", status: "Paid" },
  { customer: "Atlas & Co.", team: "Design", plan: "Scale", amount: "$1,860", status: "Paid" },
]

const invoiceColumns: ColumnDef<InvoiceRow>[] = [
  {
    accessorKey: "customer",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="-ml-2 h-auto px-2 font-medium"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Customer
        <ArrowUpDownIcon data-icon="inline-end" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="flex flex-col gap-0.5">
        <span className="font-medium">{row.original.customer}</span>
        <span className="text-muted-foreground">{row.original.team}</span>
      </div>
    ),
  },
  { accessorKey: "plan", header: "Plan" },
  {
    accessorKey: "amount",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="-ml-2 h-auto px-2 font-medium"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Amount
        <ArrowUpDownIcon data-icon="inline-end" />
      </Button>
    ),
    cell: ({ row }) => <span className="font-medium">{row.original.amount}</span>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge
        variant={
          row.original.status === "Paid"
            ? "default"
            : row.original.status === "Due"
              ? "secondary"
              : "outline"
        }
      >
        {row.original.status}
      </Badge>
    ),
  },
]

const trafficData = [
  { month: "Jan", signups: 120, revenue: 180 },
  { month: "Feb", signups: 160, revenue: 240 },
  { month: "Mar", signups: 210, revenue: 300 },
  { month: "Apr", signups: 190, revenue: 280 },
  { month: "May", signups: 250, revenue: 340 },
  { month: "Jun", signups: 320, revenue: 420 },
]

const trafficConfig = {
  signups: { label: "Signups", color: "var(--chart-1)" },
  revenue: { label: "Revenue", color: "var(--chart-2)" },
} satisfies ChartConfig

const segmentData = [
  { name: "Starter", value: 38, fill: "var(--chart-1)" },
  { name: "Growth", value: 34, fill: "var(--chart-2)" },
  { name: "Scale", value: 28, fill: "var(--chart-3)" },
]

const segmentConfig = {
  Starter: { label: "Starter", color: "var(--chart-1)" },
  Growth: { label: "Growth", color: "var(--chart-2)" },
  Scale: { label: "Scale", color: "var(--chart-3)" },
} satisfies ChartConfig

export function App() {
  const { theme } = useTheme()

  return (
    <>
      <HashRouter>
        <Routes>
          <Route element={<ShowcaseShell />}>
            <Route index element={<Navigate replace to="/foundations" />} />
            <Route path="/foundations" element={<FoundationsPage />} />
            <Route path="/forms" element={<FormsPage />} />
            <Route path="/overlays" element={<OverlaysPage />} />
            <Route path="/display" element={<DisplayPage />} />
            <Route path="/tables" element={<TablesPage />} />
            <Route path="/sidebar" element={<SidebarPage />} />
            <Route path="*" element={<Navigate replace to="/foundations" />} />
          </Route>
        </Routes>
      </HashRouter>
      <Toaster closeButton position="top-right" richColors theme={theme} />
    </>
  )
}

function ShowcaseShell() {
  const { resolvedTheme, setTheme } = useTheme()
  const location = useLocation()
  const currentPage =
    pages.find((page) => page.path === location.pathname) ?? pages[0]
  const nextTheme = resolvedTheme === "dark" ? "light" : "dark"

  return (
    <SidebarProvider defaultOpen>
      <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className="h-12"
                isActive
                render={<a href="#/foundations" />}
                size="lg"
                tooltip="Open the foundations page"
              >
                <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <SparklesIcon className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-medium">shadcn Gallery</span>
                  <span className="text-muted-foreground">
                    Multi-page component preview
                  </span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Component Pages</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {pages.map((page) => (
                  <SidebarMenuItem key={page.path}>
                    <SidebarMenuButton
                      isActive={currentPage.path === page.path}
                      render={<a href={`#${page.path}`} />}
                      tooltip={page.label}
                    >
                      <page.icon />
                      <span>{page.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
          <div className="flex flex-col gap-2 rounded-lg border border-dashed border-sidebar-border p-3 text-xs/relaxed text-sidebar-foreground/80">
            <div className="flex items-center gap-2 font-medium text-sidebar-foreground">
              <PanelLeftCloseIcon className="size-4" />
              Sidebar shortcuts
            </div>
            <div className="flex items-center gap-2">
              Press
              <KbdGroup>
                <Kbd>Ctrl</Kbd>
                <Kbd>B</Kbd>
              </KbdGroup>
              to collapse the shell.
            </div>
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b bg-background/90 px-4 py-3 backdrop-blur md:px-6">
          <SidebarTrigger />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<a href="#/foundations" />}>
                  Component gallery
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{currentPage.label}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="ml-auto flex items-center gap-2">
            <Badge variant="outline">{pages.length} pages</Badge>
            <Badge variant="secondary">Inter + Base Nova</Badge>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    aria-label={`Switch to ${nextTheme} mode`}
                    size="icon"
                    variant="outline"
                    onClick={() => setTheme(nextTheme)}
                  />
                }
              >
                {resolvedTheme === "dark" ? (
                  <SunIcon className="size-4" />
                ) : (
                  <MoonIcon className="size-4" />
                )}
              </TooltipTrigger>
              <TooltipContent>
                Switch to {nextTheme} mode
              </TooltipContent>
            </Tooltip>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-8 px-4 py-6 md:px-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <section className="flex flex-col gap-3">
      <Badge variant="outline" className="w-fit">
        {eyebrow}
      </Badge>
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
          {description}
        </p>
      </div>
    </section>
  )
}

function ShowcaseSection({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  )
}

function DemoGrid({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("grid gap-4 xl:grid-cols-2", className)}>{children}</div>
  )
}

function DemoCard({
  title,
  description,
  className,
  children,
}: {
  title: string
  description: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <Card className={cn("h-full", className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">{children}</CardContent>
    </Card>
  )
}

function FoundationsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Foundations"
        title="Typography, identity, and action styles"
        description="This page groups the everyday building blocks you usually reach for first: buttons, badges, avatars, breadcrumbs, alerts, keyboard hints, and a typography specimen."
      />

      <ShowcaseSection
        title="Typography & navigation"
        description="Text rhythm, content hierarchy, breadcrumbs, and keyboard affordances live well together."
      >
        <DemoGrid>
          <TypographyDemo />
          <NavigationBasicsDemo />
          <BreadcrumbDemo />
          <KbdDemo />
        </DemoGrid>
      </ShowcaseSection>

      <ShowcaseSection
        title="Actions & status"
        description="Variants, grouped actions, status chips, and alerts for messaging."
      >
        <DemoGrid>
          <ButtonShowcaseDemo />
          <ButtonGroupDemo />
          <BadgeDemo />
          <AlertDemo />
        </DemoGrid>
      </ShowcaseSection>

      <ShowcaseSection
        title="Identity"
        description="Avatar sizes, groups, and status markers are easiest to compare side by side."
      >
        <DemoGrid className="xl:grid-cols-1">
          <AvatarDemo />
        </DemoGrid>
      </ShowcaseSection>
    </>
  )
}

function FormsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Forms"
        title="Inputs, selectors, and choice controls"
        description="This page is tuned for form composition: text inputs, a payment field pattern, textarea variants, checkboxes, radio groups, switches, select menus, a combobox, and input OTP."
      />

      <ShowcaseSection
        title="Text inputs"
        description="Single-line, grouped, and multi-line inputs plus a payment field pattern."
      >
        <DemoGrid>
          <InputDemo />
          <PaymentFieldDemo />
          <TextareaDemo />
        </DemoGrid>
      </ShowcaseSection>

      <ShowcaseSection
        title="Selection controls"
        description="Checkbox, switch, radio-group, and selector examples with different presentation styles."
      >
        <DemoGrid>
          <CheckboxDemo />
          <SwitchDemo />
          <RadioGroupDemo />
          <SelectDemo />
        </DemoGrid>
      </ShowcaseSection>

      <ShowcaseSection
        title="Advanced input patterns"
        description="A basic combobox plus a multi-select chip version and a styled OTP entry pattern."
      >
        <DemoGrid>
          <ComboboxDemo />
          <InputOtpDemo />
        </DemoGrid>
      </ShowcaseSection>
    </>
  )
}

function OverlaysPage() {
  return (
    <>
      <PageIntro
        eyebrow="Overlays"
        title="Dialogs, menus, sheets, drawers, and feedback"
        description="Use this page to compare how the interactive overlay primitives feel in practice, from modal actions through contextual tools and toast feedback."
      />

      <ShowcaseSection
        title="Modal surfaces"
        description="A standard dialog, a destructive alert dialog, a sheet opener, and a drawer opener."
      >
        <DemoGrid>
          <DialogDemo />
          <AlertDialogDemo />
          <SheetDemo />
          <DrawerDemo />
        </DemoGrid>
      </ShowcaseSection>

      <ShowcaseSection
        title="Menus, hints, and quick actions"
        description="Command menu, context menu, tooltip patterns, and styled Sonner toast triggers."
      >
        <DemoGrid>
          <CommandMenuDemo />
          <ContextMenuDemo />
          <TooltipDemo />
          <ToastDemo />
        </DemoGrid>
      </ShowcaseSection>
    </>
  )
}

function DisplayPage() {
  return (
    <>
      <PageIntro
        eyebrow="Display"
        title="Cards, charts, carousel, progress, and empty states"
        description="This page helps you compare display-oriented components: multiple card patterns, hover cards, a carousel, progress bars, chart widgets, spinners, and empty-state treatments."
      />

      <ShowcaseSection
        title="Cards & empty states"
        description="Different card compositions plus an empty state in the same visual language."
      >
        <DemoGrid>
          <CardVariantsDemo />
          <HoverCardDemo />
          <EmptyStateDemo />
        </DemoGrid>
      </ShowcaseSection>

      <ShowcaseSection
        title="Motion & progress"
        description="Carousels, progress indicators, and spinner styles work well together for motion-heavy interfaces."
      >
        <DemoGrid>
          <CarouselDemo />
          <ProgressDemo />
          <SpinnerDemo />
        </DemoGrid>
      </ShowcaseSection>

      <ShowcaseSection
        title="Charts"
        description="A small dashboard-style section with an area chart and a distribution chart."
      >
        <DemoGrid>
          <AreaChartDemo />
          <PieChartDemo />
        </DemoGrid>
      </ShowcaseSection>
    </>
  )
}

function TablesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Tables"
        title="Pagination, classic tables, and a data table"
        description="Compare a few table styles together: a simple table, a comparison table, a richer data table with sorting and filtering, and a pagination example."
      />

      <ShowcaseSection
        title="Paging & browsing"
        description="Pagination pairs naturally with the table patterns shown below."
      >
        <DemoGrid className="xl:grid-cols-1">
          <PaginationDemo />
        </DemoGrid>
      </ShowcaseSection>

      <ShowcaseSection
        title="Different table styles"
        description="A simple invoices table plus a side-by-side pricing comparison."
      >
        <DemoGrid>
          <BasicTableDemo />
          <ComparisonTableDemo />
        </DemoGrid>
      </ShowcaseSection>

      <ShowcaseSection
        title="Data table"
        description="A sortable, filterable example using TanStack Table and the shared table primitives."
      >
        <DemoGrid className="xl:grid-cols-1">
          <DataTableDemo />
        </DemoGrid>
      </ShowcaseSection>
    </>
  )
}

function SidebarPage() {
  return (
    <>
      <PageIntro
        eyebrow="Sidebar"
        title="Sidebar shell and supporting navigation patterns"
        description="The app you are browsing is itself the sidebar example. This page highlights the shell patterns in use and adds a tabs example so you can compare another navigation surface beside the sidebar."
      />

      <ShowcaseSection
        title="Shell notes"
        description="The current layout demonstrates an inset sidebar, icon-collapse behavior, and breadcrumb pairing."
      >
        <DemoGrid>
          <SidebarNotesDemo />
          <TabsDemo />
        </DemoGrid>
      </ShowcaseSection>
    </>
  )
}

function TypographyDemo() {
  return (
    <DemoCard
      title="Typographies"
      description="A simple specimen for headings, body copy, supporting text, code, and quotations."
      className="xl:col-span-2"
    >
      <div className="flex flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">
          Build polished interfaces faster
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          The shared UI package keeps primitives, tokens, and typography aligned
          so the app feels cohesive even as the examples spread across many
          pages.
        </p>
      </div>
      <Separator />
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-semibold tracking-tight">
              Section heading
            </h2>
            <p className="text-sm leading-7 text-muted-foreground">
              Supporting text should stay easy to scan, with enough rhythm to
              make dense pages still feel calm.
            </p>
          </div>
          <blockquote className="border-l-2 pl-4 text-sm italic text-muted-foreground">
            “Design systems are less about locking things down and more about
            making good choices easy to repeat.”
          </blockquote>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium">Inline code:</span>
            <code className="rounded-md bg-muted px-2 py-1 font-mono text-xs">
              import {"{ Button }"} from &quot;@workspace/ui/components/button&quot;
            </code>
          </div>
        </div>
        <Card size="sm">
          <CardHeader>
            <CardTitle>Text scale snapshot</CardTitle>
            <CardDescription>
              Headline, body, helper, and mono samples in one place.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="text-2xl font-semibold">Display text</div>
            <div className="text-base">
              Comfortable body text for product copy and documentation.
            </div>
            <div className="text-sm text-muted-foreground">
              Muted helper text for descriptions and metadata.
            </div>
            <div className="font-mono text-xs text-muted-foreground">
              Keyboard-friendly labels and compact code samples.
            </div>
          </CardContent>
        </Card>
      </div>
    </DemoCard>
  )
}

function NavigationBasicsDemo() {
  return (
    <DemoCard
      title="Navigation basics"
      description="A few common breadcrumb-adjacent actions with tokens, icons, and supporting chips."
    >
      <div className="flex flex-wrap gap-2">
        <Badge>Live preview</Badge>
        <Badge variant="secondary">6 page routes</Badge>
        <Badge variant="outline">Shared UI package</Badge>
      </div>
      <div className="grid gap-3">
        <div className="flex items-center gap-3 rounded-lg border p-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
            <HomeIcon className="size-4" />
          </div>
          <div className="flex flex-1 flex-col gap-0.5">
            <span className="font-medium">Marketing homepage</span>
            <span className="text-muted-foreground">
              Entry point for public routes and onboarding.
            </span>
          </div>
          <Button size="sm" variant="outline">
            Open
          </Button>
        </div>
        <div className="flex items-center gap-3 rounded-lg border p-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
            <TablePropertiesIcon className="size-4" />
          </div>
          <div className="flex flex-1 flex-col gap-0.5">
            <span className="font-medium">Operations dashboard</span>
            <span className="text-muted-foreground">
              Filters, tables, and performance widgets.
            </span>
          </div>
          <ArrowRightIcon className="size-4 text-muted-foreground" />
        </div>
      </div>
    </DemoCard>
  )
}

function BreadcrumbDemo() {
  return (
    <DemoCard
      title="Breadcrumbs"
      description="A compact example showing hierarchy with a current-page marker."
    >
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#/foundations">Workspace</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#/tables">Billing</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Quarterly invoices</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
        Use breadcrumbs for deep pages, not every page. Pair them with a short
        page title and keep the last segment non-clickable.
      </div>
    </DemoCard>
  )
}

function KbdDemo() {
  return (
    <DemoCard
      title="Kbd examples"
      description="Great for command hints, menus, and tiny onboarding cues."
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between rounded-lg border p-3">
          <span className="font-medium">Open command palette</span>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </div>
        <div className="flex items-center justify-between rounded-lg border p-3">
          <span className="font-medium">Collapse sidebar</span>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>B</Kbd>
          </KbdGroup>
        </div>
        <div className="flex items-center justify-between rounded-lg border p-3">
          <span className="font-medium">Toggle theme</span>
          <Kbd>d</Kbd>
        </div>
      </div>
    </DemoCard>
  )
}

function ButtonShowcaseDemo() {
  return (
    <DemoCard
      title="Buttons"
      description="Variants and sizes side by side so you can compare density and emphasis."
    >
      <div className="flex flex-wrap gap-2">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
      </div>
      <Separator />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon">
          <SparklesIcon />
        </Button>
        <Button size="icon-sm" variant="outline">
          <BellIcon />
        </Button>
      </div>
    </DemoCard>
  )
}

function ButtonGroupDemo() {
  const [range, setRange] = React.useState<"day" | "week" | "month">("month")
  const [layout, setLayout] = React.useState<"list" | "board">("board")
  const [contactChannel, setContactChannel] = React.useState<
    "email" | "invite" | "support"
  >("email")

  return (
    <DemoCard
      title="Button groups"
      description="Segmented actions with live selection state so the groups behave like real controls."
    >
      <div className="flex flex-col gap-4">
        <ButtonGroup>
          <Button
            variant={range === "day" ? "default" : "outline"}
            onClick={() => setRange("day")}
          >
            Day
          </Button>
          <Button
            variant={range === "week" ? "default" : "outline"}
            onClick={() => setRange("week")}
          >
            Week
          </Button>
          <Button
            variant={range === "month" ? "default" : "outline"}
            onClick={() => setRange("month")}
          >
            Month
          </Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="outline">
            <SearchIcon data-icon="inline-start" />
            Filter
          </Button>
          <ButtonGroupSeparator />
          <ButtonGroupText>
            <GripIcon />
            {layout === "list" ? "List view" : "Board view"}
          </ButtonGroupText>
          <ButtonGroupSeparator />
          <Button
            variant={layout === "list" ? "default" : "outline"}
            onClick={() => setLayout("list")}
          >
            List
          </Button>
          <Button
            variant={layout === "board" ? "default" : "outline"}
            onClick={() => setLayout("board")}
          >
            Board
          </Button>
        </ButtonGroup>
        <ButtonGroup orientation="vertical" className="w-full">
          <Button
            variant={contactChannel === "email" ? "secondary" : "outline"}
            className="justify-start"
            onClick={() => setContactChannel("email")}
          >
            <MailIcon data-icon="inline-start" />
            Email members
          </Button>
          <Button
            variant={contactChannel === "invite" ? "secondary" : "outline"}
            className="justify-start"
            onClick={() => setContactChannel("invite")}
          >
            <UsersIcon data-icon="inline-start" />
            Invite collaborators
          </Button>
          <Button
            variant={contactChannel === "support" ? "secondary" : "outline"}
            className="justify-start"
            onClick={() => setContactChannel("support")}
          >
            <LifeBuoyIcon data-icon="inline-start" />
            Contact support
          </Button>
        </ButtonGroup>
        <p className="text-sm text-muted-foreground">
          Current selection: {range} range, {layout} layout, {contactChannel}{" "}
          action.
        </p>
      </div>
    </DemoCard>
  )
}

function BadgeDemo() {
  return (
    <DemoCard
      title="Badge"
      description="Status, metadata, and inline labels with different emphasis levels."
    >
      <div className="flex flex-wrap gap-2">
        <Badge>Active</Badge>
        <Badge variant="secondary">Invited</Badge>
        <Badge variant="outline">Requires review</Badge>
        <Badge variant="ghost">Neutral</Badge>
        <Badge variant="destructive">Overdue</Badge>
      </div>
      <div className="rounded-lg border p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <div className="font-medium">Design QA queue</div>
            <div className="text-sm text-muted-foreground">
              12 issues need follow-up before tomorrow&apos;s release window.
            </div>
          </div>
          <Badge variant="secondary">12 open</Badge>
        </div>
      </div>
    </DemoCard>
  )
}

function AlertDemo() {
  return (
    <DemoCard
      title="Alerts"
      description="Informational and destructive states with supporting actions."
    >
      <Alert>
        <ShieldCheckIcon />
        <AlertTitle>Everything is synced</AlertTitle>
        <AlertDescription>
          Your most recent content edits have been saved and deployed to the
          staging preview.
        </AlertDescription>
        <AlertAction>
          <Button size="xs" variant="outline">
            View preview
          </Button>
        </AlertAction>
      </Alert>
      <Alert variant="destructive">
        <ShieldAlertIcon />
        <AlertTitle>Payment retry required</AlertTitle>
        <AlertDescription>
          The last invoice failed to charge. Update the billing method before
          your team loses access.
        </AlertDescription>
      </Alert>
    </DemoCard>
  )
}

function AvatarDemo() {
  return (
    <DemoCard
      title="Avatar"
      description="Single avatars, grouped avatars, and status badges for presence."
    >
      <div className="flex flex-wrap items-end gap-4">
        <Avatar size="sm">
          <AvatarImage alt="Maya Chen" src="https://i.pravatar.cc/80?img=32" />
          <AvatarFallback>MC</AvatarFallback>
          <AvatarBadge />
        </Avatar>
        <Avatar>
          <AvatarImage alt="Luca Ross" src="https://i.pravatar.cc/80?img=12" />
          <AvatarFallback>LR</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarImage alt="Priya Rao" src="https://i.pravatar.cc/80?img=22" />
          <AvatarFallback>PR</AvatarFallback>
          <AvatarBadge />
        </Avatar>
      </div>
      <Separator />
      <div className="flex flex-col gap-3">
        <div className="font-medium">Team review squad</div>
        <AvatarGroup>
          <Avatar>
            <AvatarImage alt="Maya Chen" src="https://i.pravatar.cc/80?img=32" />
            <AvatarFallback>MC</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage alt="Luca Ross" src="https://i.pravatar.cc/80?img=12" />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage alt="Priya Rao" src="https://i.pravatar.cc/80?img=22" />
            <AvatarFallback>PR</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+4</AvatarGroupCount>
        </AvatarGroup>
      </div>
    </DemoCard>
  )
}

function InputDemo() {
  return (
    <DemoCard
      title="Inputs"
      description="Basic inputs and grouped controls for filters or search."
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="workspace-name">Workspace name</FieldLabel>
          <Input id="workspace-name" defaultValue="Northstar Portal" />
        </Field>
        <Field>
          <FieldLabel htmlFor="search-releases">Release search</FieldLabel>
          <InputGroup>
            <InputGroupAddon align="inline-start">
              <SearchIcon className="size-3.5" />
            </InputGroupAddon>
            <InputGroupInput
              id="search-releases"
              placeholder="Search releases, tickets, or owners"
            />
            <InputGroupAddon align="inline-end">
              <Kbd>/</Kbd>
            </InputGroupAddon>
          </InputGroup>
        </Field>
      </FieldGroup>
    </DemoCard>
  )
}

function PaymentFieldDemo() {
  return (
    <DemoCard
      title="Payment field"
      description="A payment form pattern composed from field, badge, and input-group primitives."
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="card-number">Card number</FieldLabel>
          <InputGroup>
            <InputGroupAddon align="inline-start">
              <CreditCardIcon className="size-3.5" />
            </InputGroupAddon>
            <InputGroupInput
              id="card-number"
              defaultValue="4242 4242 4242 4242"
            />
            <InputGroupAddon align="inline-end">
              <Badge variant="outline">Visa</Badge>
            </InputGroupAddon>
          </InputGroup>
          <FieldDescription>
            Supports major cards and wallet-based checkout.
          </FieldDescription>
        </Field>
        <div className="grid gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="card-expiry">Expiry</FieldLabel>
            <Input id="card-expiry" defaultValue="08 / 29" />
          </Field>
          <Field>
            <FieldLabel htmlFor="card-cvc">CVC</FieldLabel>
            <InputGroup>
              <InputGroupInput id="card-cvc" defaultValue="128" />
              <InputGroupAddon align="inline-end">
                <InputGroupText>Secure</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </div>
      </FieldGroup>
    </DemoCard>
  )
}

function TextareaDemo() {
  return (
    <DemoCard
      title="Textareas"
      description="A plain textarea and an add-on variant for longer notes."
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="release-notes">Release notes</FieldLabel>
          <Textarea
            id="release-notes"
            defaultValue="Shipped a cleaner onboarding flow, a refreshed settings table, and a compact mobile action bar."
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="support-reply">Support reply draft</FieldLabel>
          <InputGroup className="min-h-28 items-start">
            <InputGroupAddon align="block-start">
              <InputGroupText>
                <MailIcon className="size-3.5" />
                Reply
              </InputGroupText>
            </InputGroupAddon>
            <InputGroupTextarea
              id="support-reply"
              defaultValue="Thanks for the note. We were able to reproduce the issue and already have a fix in QA."
            />
          </InputGroup>
        </Field>
      </FieldGroup>
    </DemoCard>
  )
}

function CheckboxDemo() {
  const [checkedItems, setCheckedItems] = React.useState({
    product: true,
    engineering: false,
    support: true,
  })

  return (
    <DemoCard
      title="Checkbox"
      description="Basic, card-like, and disabled checkbox styles."
    >
      <FieldSet>
        <FieldLegend>Notify these teams</FieldLegend>
        <Field orientation="horizontal">
          <Checkbox
            checked={checkedItems.product}
            onCheckedChange={(checked) =>
              setCheckedItems((current) => ({
                ...current,
                product: Boolean(checked),
              }))
            }
          />
          <FieldContent>
            <FieldTitle>Product</FieldTitle>
            <FieldDescription>
              Send weekly roadmap updates to PMs and leads.
            </FieldDescription>
          </FieldContent>
        </Field>
        <Field orientation="horizontal">
          <Checkbox
            checked={checkedItems.engineering}
            onCheckedChange={(checked) =>
              setCheckedItems((current) => ({
                ...current,
                engineering: Boolean(checked),
              }))
            }
          />
          <FieldContent>
            <FieldTitle>Engineering</FieldTitle>
            <FieldDescription>
              Include incident notes and deployment timings.
            </FieldDescription>
          </FieldContent>
        </Field>
        <Field data-disabled orientation="horizontal">
          <Checkbox checked disabled />
          <FieldContent>
            <FieldTitle>Support</FieldTitle>
            <FieldDescription>
              Locked because this list is managed globally.
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldSet>
    </DemoCard>
  )
}

function SwitchDemo() {
  const [settings, setSettings] = React.useState({
    emails: true,
    push: false,
    digest: true,
  })

  return (
    <DemoCard
      title="Switch"
      description="Different switch rows for preferences and delivery channels."
    >
      <FieldGroup>
        <Field orientation="horizontal">
          <Switch
            checked={settings.emails}
            onCheckedChange={(checked) =>
              setSettings((current) => ({ ...current, emails: Boolean(checked) }))
            }
          />
          <FieldContent>
            <FieldTitle>Shipment emails</FieldTitle>
            <FieldDescription>
              Send customers status updates for each fulfillment step.
            </FieldDescription>
          </FieldContent>
        </Field>
        <Field orientation="horizontal">
          <Switch
            checked={settings.push}
            onCheckedChange={(checked) =>
              setSettings((current) => ({ ...current, push: Boolean(checked) }))
            }
          />
          <FieldContent>
            <FieldTitle>Push notifications</FieldTitle>
            <FieldDescription>
              Use lighter, real-time updates for mobile activity.
            </FieldDescription>
          </FieldContent>
        </Field>
        <Field orientation="horizontal">
          <Switch
            size="sm"
            checked={settings.digest}
            onCheckedChange={(checked) =>
              setSettings((current) => ({ ...current, digest: Boolean(checked) }))
            }
          />
          <FieldContent>
            <FieldTitle>Daily summary</FieldTitle>
            <FieldDescription>
              Compact digest of activity, mentions, and blockers.
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldGroup>
    </DemoCard>
  )
}

function RadioGroupDemo() {
  const [plan, setPlan] = React.useState("growth")

  return (
    <DemoCard
      title="Radio group"
      description="A plan selector built with fieldset + legend and descriptive rows."
    >
      <FieldSet>
        <FieldLegend>Choose a publishing plan</FieldLegend>
        <RadioGroup value={plan} onValueChange={setPlan}>
          <Field orientation="horizontal">
            <RadioGroupItem value="starter" id="plan-starter" />
            <FieldContent>
              <FieldLabel htmlFor="plan-starter">Starter</FieldLabel>
              <FieldDescription>
                Launch one project with simple collaboration.
              </FieldDescription>
            </FieldContent>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="growth" id="plan-growth" />
            <FieldContent>
              <FieldLabel htmlFor="plan-growth">Growth</FieldLabel>
              <FieldDescription>
                Best for teams shipping weekly campaigns and experiments.
              </FieldDescription>
            </FieldContent>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="scale" id="plan-scale" />
            <FieldContent>
              <FieldLabel htmlFor="plan-scale">Scale</FieldLabel>
              <FieldDescription>
                Advanced permissions, automation, and performance analytics.
              </FieldDescription>
            </FieldContent>
          </Field>
        </RadioGroup>
      </FieldSet>
    </DemoCard>
  )
}

function SelectDemo() {
  const selectItems = [
    { value: "all", label: "All regions" },
    { value: "emea", label: "EMEA" },
    { value: "amer", label: "Americas" },
    { value: "apac", label: "APAC" },
  ]

  return (
    <DemoCard
      title="Selector"
      description="A standard select menu plus grouped destination options."
    >
      <div className="grid gap-4">
        <Field>
          <FieldLabel htmlFor="region-select">Reporting region</FieldLabel>
          <Select defaultValue="all" items={selectItems}>
            <SelectTrigger id="region-select" className="w-full justify-between">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {selectItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel htmlFor="destination-select">Destination</FieldLabel>
          <Select
            defaultValue={destinations[0]}
            items={destinations}
            itemToStringLabel={(item) => item.label}
          >
            <SelectTrigger
              id="destination-select"
              className="w-full justify-between"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["Europe", "Asia", "South America"].map((group) => (
                <SelectGroup key={group}>
                  <SelectLabel>{group}</SelectLabel>
                  {destinations
                    .filter((item) => item.group === group)
                    .map((item) => (
                      <SelectItem key={item.value} value={item}>
                        {item.label}
                      </SelectItem>
                    ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>
    </DemoCard>
  )
}

function ComboboxDemo() {
  const anchor = useComboboxAnchor()

  return (
    <DemoCard
      title="Combobox"
      description="A basic searchable combobox plus a multi-select chips pattern."
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="framework-combobox">Framework</FieldLabel>
          <Combobox items={frameworks}>
            <ComboboxInput
              id="framework-combobox"
              placeholder="Select a framework"
            />
            <ComboboxContent>
              <ComboboxEmpty>No framework found.</ComboboxEmpty>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Field>
        <Field>
          <FieldLabel>Stack preview</FieldLabel>
          <Combobox
            autoHighlight
            defaultValue={[frameworks[0], frameworks[4]]}
            items={frameworks}
            multiple
          >
            <ComboboxChips ref={anchor}>
              <ComboboxValue>
                {(values) => (
                  <>
                    {values.map((value: string) => (
                      <ComboboxChip key={value}>{value}</ComboboxChip>
                    ))}
                    <ComboboxChipsInput />
                  </>
                )}
              </ComboboxValue>
            </ComboboxChips>
            <ComboboxContent anchor={anchor}>
              <ComboboxInput
                className="w-full"
                placeholder="Search frameworks"
                showTrigger={false}
              />
              <ComboboxEmpty>No framework found.</ComboboxEmpty>
              <ComboboxList>
                <ComboboxGroup items={frameworks}>
                  <ComboboxLabel>Popular stacks</ComboboxLabel>
                  <ComboboxCollection>
                    {(item) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxCollection>
                  <ComboboxSeparator />
                </ComboboxGroup>
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Field>
      </FieldGroup>
    </DemoCard>
  )
}

function InputOtpDemo() {
  return (
    <DemoCard
      title="Input OTP"
      description="A basic two-group OTP and a compact 4-digit PIN layout."
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="otp-code">Verification code</FieldLabel>
          <InputOTP id="otp-code" maxLength={6} pattern={REGEXP_ONLY_DIGITS}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            Try typing numbers only. This pattern matches most login flows.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="pin-code">Backup PIN</FieldLabel>
          <InputOTP id="pin-code" maxLength={4} pattern={REGEXP_ONLY_DIGITS}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
          <FieldError errors={[{ message: "Use 4 digits for the fallback PIN." }]} />
        </Field>
      </FieldGroup>
    </DemoCard>
  )
}

function DialogDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <DemoCard
      title="Dialog"
      description="A classic modal with title, description, and footer actions."
    >
      <Dialog open={open} onOpenChange={setOpen}>
        <Button onClick={() => setOpen(true)}>Open dialog</Button>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Publish the release notes?</DialogTitle>
            <DialogDescription>
              Your notes will be visible to customers on the public changelog as
              soon as you confirm.
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
            Version 3.8 ships a new reporting table, more consistent filters,
            and a lighter mobile toolbar.
          </div>
          <DialogFooter showCloseButton>
            <Button>Publish update</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DemoCard>
  )
}

function AlertDialogDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <DemoCard
      title="Alert dialog"
      description="A more explicit destructive confirmation pattern."
    >
      <AlertDialog open={open} onOpenChange={setOpen}>
        <Button variant="destructive" onClick={() => setOpen(true)}>
          Remove workspace
        </Button>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogMedia>
              <ShieldAlertIcon />
            </AlertDialogMedia>
            <AlertDialogTitle>Delete the entire workspace?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes projects, comments, and usage history. Keep this for
              destructive flows that should not feel casual.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                toast.error("Workspace removed")
                setOpen(false)
              }}
            >
              Delete forever
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DemoCard>
  )
}

function SheetDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <DemoCard
      title="Sheet opener"
      description="Useful for edge-mounted settings panels and quick-edit flows."
    >
      <Sheet open={open} onOpenChange={setOpen}>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open sheet
        </Button>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Page settings</SheetTitle>
            <SheetDescription>
              Adjust the visibility of the campaign blocks shown to customers.
            </SheetDescription>
          </SheetHeader>
          <FieldGroup className="px-6">
            <Field orientation="horizontal">
              <Switch checked />
              <FieldContent>
                <FieldTitle>Show pricing banner</FieldTitle>
                <FieldDescription>
                  Keep the launch promo at the top of the page.
                </FieldDescription>
              </FieldContent>
            </Field>
            <Field orientation="horizontal">
              <Switch checked={false} />
              <FieldContent>
                <FieldTitle>Enable experimental layout</FieldTitle>
                <FieldDescription>
                  Swap to the newer two-column hero treatment.
                </FieldDescription>
              </FieldContent>
            </Field>
          </FieldGroup>
          <SheetFooter>
            <Button variant="outline">Cancel</Button>
            <Button>Save changes</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </DemoCard>
  )
}

function DrawerDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <DemoCard
      title="Drawer opener"
      description="A bottom drawer works well for mobile-friendly summaries and next actions."
    >
      <Drawer open={open} onOpenChange={setOpen}>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Open drawer
        </Button>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Shipment summary</DrawerTitle>
            <DrawerDescription>
              Review the order before confirming fulfillment.
            </DrawerDescription>
          </DrawerHeader>
          <div className="grid gap-3 px-4 pb-2">
            <div className="flex items-center justify-between rounded-lg border p-3">
              <span>Warehouse</span>
              <span className="font-medium">Madrid West</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <span>Items</span>
              <span className="font-medium">14 packed</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <span>Carrier</span>
              <span className="font-medium">Express delivery</span>
            </div>
          </div>
          <DrawerFooter>
            <Button>Confirm shipment</Button>
            <Button variant="outline">Keep editing</Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </DemoCard>
  )
}

function CommandMenuDemo() {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setOpen((current) => !current)
      }
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  return (
    <DemoCard
      title="Command menu"
      description="Open the command palette with the button below or press Ctrl/Cmd + K."
    >
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setOpen(true)}>
          <CommandIcon data-icon="inline-start" />
          Open command menu
        </Button>
        <Badge variant="outline">
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Badge>
      </div>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder="Search pages, shortcuts, and actions..." />
          <CommandList>
            <CommandEmpty>No matching commands.</CommandEmpty>
            <CommandGroup heading="Pages">
              {pages.map((page) => (
                <CommandItem
                  key={page.path}
                  onSelect={() => {
                    window.location.hash = page.path
                    setOpen(false)
                  }}
                >
                  <page.icon />
                  {page.label}
                  <CommandShortcut>Go</CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Quick actions">
              <CommandItem
                onSelect={() => {
                  toast.success("Release published")
                  setOpen(false)
                }}
              >
                <TrendingUpIcon />
                Publish release
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  toast.info("Audit opened")
                  setOpen(false)
                }}
              >
                <ShieldCheckIcon />
                Open audit log
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </DemoCard>
  )
}

function ContextMenuDemo() {
  const [compact, setCompact] = React.useState(true)
  const [assignee, setAssignee] = React.useState("maya")

  return (
    <DemoCard
      title="Context menu"
      description="Right click the panel to compare regular items, checkbox items, radio items, and a submenu."
    >
      <ContextMenu>
        <ContextMenuTrigger className="rounded-xl border border-dashed p-6">
          <div className="flex flex-col gap-2">
            <div className="font-medium">Right-click this task card</div>
            <div className="text-sm text-muted-foreground">
              The menu combines quick actions, density toggles, assignee
              picking, and a nested submenu.
            </div>
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel>Issue card actions</ContextMenuLabel>
          <ContextMenuGroup>
            <ContextMenuItem>
              <BookOpenIcon />
              Open details
              <ContextMenuShortcut>O</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <UsersIcon />
              Reassign
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuCheckboxItem
            checked={compact}
            onCheckedChange={(checked) => setCompact(Boolean(checked))}
          >
            Compact density
          </ContextMenuCheckboxItem>
          <ContextMenuSeparator />
          <ContextMenuSub>
            <ContextMenuSubTrigger inset>
              <UsersIcon />
              Assign owner
            </ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuRadioGroup
                value={assignee}
                onValueChange={(value) => setAssignee(value)}
              >
                <ContextMenuRadioItem value="maya">
                  Maya Chen
                </ContextMenuRadioItem>
                <ContextMenuRadioItem value="luca">
                  Luca Ross
                </ContextMenuRadioItem>
                <ContextMenuRadioItem value="priya">
                  Priya Rao
                </ContextMenuRadioItem>
              </ContextMenuRadioGroup>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>
    </DemoCard>
  )
}

function TooltipDemo() {
  return (
    <DemoCard
      title="Tooltips"
      description="Short hints, keyboard affordances, and icon-only controls."
    >
      <div className="flex flex-wrap items-center gap-3">
        <Tooltip>
          <TooltipTrigger className={buttonVariants({ variant: "outline" })}>
            Hover for details
          </TooltipTrigger>
          <TooltipContent>
            Release health looks good.
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger
            className={buttonVariants({ size: "icon-sm", variant: "ghost" })}
          >
            <BellIcon />
          </TooltipTrigger>
          <TooltipContent>
            Notification center
            <KbdGroup>
              <Kbd>G</Kbd>
              <Kbd>N</Kbd>
            </KbdGroup>
          </TooltipContent>
        </Tooltip>
      </div>
      <div className="rounded-lg border p-3 text-sm text-muted-foreground">
        Tooltips work best when the label is short and the trigger already hints
        at the action.
      </div>
    </DemoCard>
  )
}

function ToastDemo() {
  return (
    <DemoCard
      title="Sonner toast opener"
      description="A few common toast styles with different urgency levels."
    >
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={() =>
            toast.success("Profile saved", {
              description: "Your billing and team settings are now up to date.",
            })
          }
        >
          Success
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast.info("Invite queued", {
              description:
                "The email will be sent as soon as the recipient list syncs.",
            })
          }
        >
          Info
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.warning("Review required", {
              description:
                "A few changes need approval before publishing.",
            })
          }
        >
          Warning
        </Button>
        <Button
          variant="destructive"
          onClick={() =>
            toast.error("Payment failed", {
              description:
                "The retry also failed. Update your billing method.",
            })
          }
        >
          Error
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            const id = toast.loading("Uploading assets...")

            window.setTimeout(() => {
              toast.dismiss(id)
              toast.success("Assets uploaded")
            }, 1200)
          }}
        >
          Loading
        </Button>
      </div>
    </DemoCard>
  )
}

function CardVariantsDemo() {
  return (
    <DemoCard
      title="Different cards"
      description="Stats, profile, and pricing card compositions using the same card primitive."
    >
      <div className="grid gap-4 xl:grid-cols-3">
        <Card size="sm">
          <CardHeader>
            <CardDescription>Monthly recurring revenue</CardDescription>
            <CardTitle>$84,200</CardTitle>
            <CardAction>
              <Badge>+12.4%</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            143 active customers upgraded in the last 30 days.
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <Avatar size="lg">
              <AvatarImage alt="Maya Chen" src="https://i.pravatar.cc/80?img=32" />
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <CardTitle>Maya Chen</CardTitle>
            <CardDescription>Product design lead</CardDescription>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Owns the navigation refresh and the responsive layout system.
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardDescription>Scale plan</CardDescription>
            <CardTitle>$129 / month</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span>Unlimited projects</span>
            <span>Advanced analytics</span>
            <span>Priority support</span>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Upgrade now</Button>
          </CardFooter>
        </Card>
      </div>
    </DemoCard>
  )
}

function HoverCardDemo() {
  return (
    <DemoCard
      title="Hover card"
      description="Lightweight contextual detail on hover without leaving the page."
    >
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span>Hover the contributor badge:</span>
        <HoverCard>
          <HoverCardTrigger
            className={buttonVariants({ size: "sm", variant: "outline" })}
          >
            <UsersIcon data-icon="inline-start" />
            12 contributors
          </HoverCardTrigger>
          <HoverCardContent>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage alt="Maya Chen" src="https://i.pravatar.cc/80?img=32" />
                  <AvatarFallback>MC</AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-0.5">
                  <span className="font-medium">Maya Chen</span>
                  <span className="text-muted-foreground">
                    Reviewing layout consistency and mobile spacing.
                  </span>
                </div>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Last active</span>
                <span>12 minutes ago</span>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    </DemoCard>
  )
}

function EmptyStateDemo() {
  return (
    <DemoCard
      title="Empty component"
      description="A reusable empty-state shell for zero-data situations."
    >
      <Empty className="rounded-xl border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <PackageIcon />
          </EmptyMedia>
          <EmptyTitle>No shipments scheduled</EmptyTitle>
          <EmptyDescription>
            Connect a warehouse or create your first shipment to fill this
            space.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>
            <ArrowRightIcon data-icon="inline-start" />
            Create shipment
          </Button>
        </EmptyContent>
      </Empty>
    </DemoCard>
  )
}

function CarouselDemo() {
  return (
    <DemoCard
      title="Carousel"
      description="A simple card carousel for highlights, testimonials, or featured collections."
    >
      <Carousel className="mx-auto w-full max-w-xl">
        <CarouselContent>
          {[
            {
              title: "Shipping performance",
              text: "Average dispatch time dropped from 19h to 11h after the workflow cleanup.",
              icon: TrendingUpIcon,
            },
            {
              title: "Support response",
              text: "The new triage panel helped the team close 28% more tickets this week.",
              icon: LifeBuoyIcon,
            },
            {
              title: "Onboarding",
              text: "A shorter setup flow improved trial activation across every team segment.",
              icon: ZapIcon,
            },
          ].map((slide) => (
            <CarouselItem key={slide.title}>
              <Card className="h-full">
                <CardHeader>
                  <CardAction>
                    <Badge variant="outline">Highlight</Badge>
                  </CardAction>
                  <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                    <slide.icon className="size-4" />
                  </div>
                  <CardTitle>{slide.title}</CardTitle>
                  <CardDescription>{slide.text}</CardDescription>
                </CardHeader>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </DemoCard>
  )
}

function ProgressDemo() {
  return (
    <DemoCard
      title="Progress bar"
      description="A few progress states for onboarding, uploads, and rollout tracking."
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-sm">
            <span>Workspace setup</span>
            <span className="text-muted-foreground">24%</span>
          </div>
          <Progress value={24} />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-sm">
            <span>Asset upload</span>
            <span className="text-muted-foreground">67%</span>
          </div>
          <Progress value={67} />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-sm">
            <span>Rollout complete</span>
            <span className="text-muted-foreground">96%</span>
          </div>
          <Progress value={96} />
        </div>
      </div>
    </DemoCard>
  )
}

function SpinnerDemo() {
  return (
    <DemoCard
      title="Spinners"
      description="A few sizes and use contexts to compare the loading treatment."
    >
      <div className="flex flex-wrap items-center gap-4">
        <Spinner className="size-4" />
        <Spinner className="size-5" />
        <Spinner className="size-6 text-primary" />
      </div>
      <div className="flex items-center gap-3 rounded-lg border p-3">
        <Spinner className="size-5 text-primary" />
        <div className="flex flex-col gap-0.5">
          <span className="font-medium">Publishing assets</span>
          <span className="text-sm text-muted-foreground">
            Processing images and refreshing preview URLs.
          </span>
        </div>
      </div>
    </DemoCard>
  )
}

function AreaChartDemo() {
  return (
    <DemoCard
      title="Chart"
      description="An area chart for growth over time using the shared chart container."
    >
      <ChartContainer config={trafficConfig}>
        <AreaChart
          accessibilityLayer
          data={trafficData}
          margin={{ left: 12, right: 12 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="month"
            tickLine={false}
            tickMargin={8}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="line" />}
          />
          <Area
            dataKey="signups"
            fill="var(--color-signups)"
            fillOpacity={0.3}
            stroke="var(--color-signups)"
            type="natural"
          />
          <Area
            dataKey="revenue"
            fill="var(--color-revenue)"
            fillOpacity={0.18}
            stroke="var(--color-revenue)"
            type="natural"
          />
        </AreaChart>
      </ChartContainer>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <TrendingUpIcon className="size-4 text-foreground" />
        Signups and revenue both moved upward across the last six months.
      </div>
    </DemoCard>
  )
}

function PieChartDemo() {
  return (
    <DemoCard
      title="Segment distribution"
      description="A compact pie chart showing plan mix across the current customer base."
    >
      <ChartContainer
        className="mx-auto h-[260px] w-full max-w-[260px]"
        config={segmentConfig}
      >
        <PieChart>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Pie
            data={segmentData}
            dataKey="value"
            innerRadius={52}
            nameKey="name"
            strokeWidth={5}
          >
            {segmentData.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>
      <div className="flex flex-wrap gap-2">
        {segmentData.map((segment) => (
          <Badge key={segment.name} variant="outline">
            {segment.name}: {segment.value}%
          </Badge>
        ))}
      </div>
    </DemoCard>
  )
}

function PaginationDemo() {
  return (
    <DemoCard
      title="Pagination example"
      description="A classic pagination row with active, previous, next, and overflow states."
    >
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#/tables" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#/foundations">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#/forms" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#/overlays">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#/display" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </DemoCard>
  )
}

function BasicTableDemo() {
  return (
    <DemoCard
      title="Basic table"
      description="A straightforward invoices table with summary footer."
    >
      <Table>
        <TableCaption>Open invoices for the current quarter.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Client</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoiceRows.slice(0, 4).map((row) => (
            <TableRow key={row.customer}>
              <TableCell className="font-medium">{row.customer}</TableCell>
              <TableCell>{row.team}</TableCell>
              <TableCell>
                <Badge variant={row.status === "Paid" ? "default" : "outline"}>
                  {row.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">{row.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total booked revenue</TableCell>
            <TableCell className="text-right">$4,480</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </DemoCard>
  )
}

function ComparisonTableDemo() {
  return (
    <DemoCard
      title="Comparison table"
      description="A more decision-oriented table for comparing plan capabilities."
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Plan</TableHead>
            <TableHead>Editors</TableHead>
            <TableHead>Support</TableHead>
            <TableHead>Analytics</TableHead>
            <TableHead className="text-right">Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {comparisonRows.map((row) => (
            <TableRow key={row.name}>
              <TableCell className="font-medium">{row.name}</TableCell>
              <TableCell>{row.editors}</TableCell>
              <TableCell>{row.support}</TableCell>
              <TableCell>{row.analytics}</TableCell>
              <TableCell className="text-right">{row.price}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </DemoCard>
  )
}

function DataTableDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [filter, setFilter] = React.useState("")

  const table = useReactTable({
    data: invoiceRows,
    columns: invoiceColumns,
    state: {
      sorting,
      globalFilter: filter,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <DemoCard
      title="Data table"
      description="Filter by customer or team, then sort by customer or amount."
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Input
            className="max-w-sm"
            onChange={(event) => setFilter(event.target.value)}
            placeholder="Filter customer or team..."
            value={filter}
          />
          <Badge variant="secondary">
            {table.getFilteredRowModel().rows.length} matching rows
          </Badge>
        </div>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </DemoCard>
  )
}

function SidebarNotesDemo() {
  return (
    <DemoCard
      title="Sidebar example"
      description="The shell you’re using is the component example: it uses an inset sidebar, an icon-collapse mode, and breadcrumb pairing."
    >
      <div className="grid gap-3">
        <div className="flex items-center gap-3 rounded-lg border p-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
            <LayoutTemplateIcon className="size-4" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-medium">Inset layout</span>
            <span className="text-sm text-muted-foreground">
              The content area floats slightly inside the viewport while the
              sidebar stays anchored.
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border p-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
            <PanelLeftCloseIcon className="size-4" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-medium">Keyboard collapse</span>
            <span className="text-sm text-muted-foreground">
              Use
              {" "}
              <KbdGroup>
                <Kbd>Ctrl</Kbd>
                <Kbd>B</Kbd>
              </KbdGroup>
              {" "}
              to toggle the shell quickly.
            </span>
          </div>
        </div>
      </div>
    </DemoCard>
  )
}

function TabsDemo() {
  return (
    <DemoCard
      title="Tabs"
      description="Tabs can live alongside the sidebar for local page-level organization."
    >
      <Tabs defaultValue="notes">
        <TabsList>
          <TabsTrigger value="notes">Navigation</TabsTrigger>
          <TabsTrigger value="shortcuts">Shortcuts</TabsTrigger>
          <TabsTrigger value="composition">Composition</TabsTrigger>
        </TabsList>
        <TabsContent value="notes">
          <div className="rounded-lg border p-4 text-sm text-muted-foreground">
            Use the sidebar for broad section changes and tabs for smaller
            in-page state changes, like views or filters.
          </div>
        </TabsContent>
        <TabsContent value="shortcuts">
          <div className="flex items-center gap-2 rounded-lg border p-4 text-sm">
            <KbdGroup>
              <Kbd>Ctrl</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
            opens the command palette while
            {" "}
            <Kbd>d</Kbd>
            {" "}
            toggles the theme.
          </div>
        </TabsContent>
        <TabsContent value="composition">
          <div className="rounded-lg border p-4 text-sm text-muted-foreground">
            The app shell combines sidebar, breadcrumb, badges, cards, and
            typography in one reusable layout frame.
          </div>
        </TabsContent>
      </Tabs>
    </DemoCard>
  )
}
