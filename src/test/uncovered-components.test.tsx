import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useForm } from "react-hook-form"
import { SimplePagination } from "../components/molecules/pagination"
import { ApplicationShell } from "../components/application-shell"
import {
  AuthLayout,
  DashboardPage,
  DetailPage,
  ListPage,
  SplitViewPage,
} from "../components/templates/page-templates"
import { MoonWitnessBrand, MoonWitnessMark } from "../components/brand"
import { DomainRecordSummary } from "../components/domain-record-summary"
import { ObservatoryFooter } from "../components/observatory-footer"
import { WebStats, type WebStatsData } from "../components/web-stats"
import { WorkflowStrip } from "../components/workflow-strip"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../components/ui/form"
import { Input } from "../components/ui/input"

const sampleStats: WebStatsData = {
  type: "web-stats",
  domain: "moonwitness.biz.id",
  period: "24h",
  updated_at: "2026-12-24T00:00:00Z",
  status: "operational",
  live_probe: {
    reachable: true,
    target_url: "https://moonwitness.biz.id",
    response_time_ms: 42,
    http_status: 200,
    edge_datacenter: "SIN",
    protocol: "HTTP/2",
  },
  traffic_overview: {
    pageviews_24h: 1240,
    unique_visitors_24h: 318,
    realtime_active_visitors_5m: 9,
    avg_pages_per_session: 3.9,
    bounce_rate_percent: 28,
    visitor_types: { new_visitors: 210, returning_visitors: 108 },
  },
  charts: {
    hourly_24h: [
      { timestamp: "2026-12-24T00:00:00Z", hour: "00:00", pageviews: 120, visitors: 32 },
      { timestamp: "2026-12-24T01:00:00Z", hour: "01:00", pageviews: 0, visitors: 0 },
    ],
  },
  top_pages: [{ path: "/cases/jerusalem-70", views: 410, percentage: 33 }],
  client_environment: {
    devices: [{ device: "Desktop", count: 220, percentage: 69 }],
    top_browsers: [{ browser: "Chrome", count: 190, percentage: 60 }],
    operating_systems: [{ os: "Windows", count: 140, percentage: 44 }],
  },
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe("SimplePagination", () => {
  it("navigates across pages and disables boundary buttons", async () => {
    const user = userEvent.setup()
    const onPageChange = vi.fn()
    const { rerender } = render(<SimplePagination page={1} pages={3} onPageChange={onPageChange} />)

    expect(screen.getByRole("navigation", { name: "Pagination" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled()
    await user.click(screen.getByRole("button", { name: "Next" }))
    expect(onPageChange).toHaveBeenCalledWith(2)

    rerender(<SimplePagination page={3} pages={3} onPageChange={onPageChange} />)
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled()
    await user.click(screen.getByRole("button", { name: "Previous" }))
    expect(onPageChange).toHaveBeenCalledWith(2)
  })
})

describe("MoonWitnessBrand and MoonWitnessMark", () => {
  it("renders accessible mark and compact/ecosystem variants", () => {
    const { rerender } = render(<MoonWitnessMark title="Custom Mark" />)
    expect(screen.getByRole("img", { name: "Custom Mark" })).toBeInTheDocument()

    rerender(<MoonWitnessBrand ecosystem subtitle="Cross-domain research" />)
    expect(screen.getByText(/ROCKSOUL/)).toBeInTheDocument()
    expect(screen.getByText("Cross-domain research")).toBeInTheDocument()

    rerender(<MoonWitnessBrand compact subtitle="Hidden in compact" />)
    expect(screen.queryByText("Hidden in compact")).not.toBeInTheDocument()
  })
})

describe("DomainRecordSummary", () => {
  it("renders canonical owner prefixes and links when href is provided", () => {
    render(
      <DomainRecordSummary
        records={[
          { domain: "EVENT", recordId: "EVT-1", title: "Historical event", status: "attested", href: "#evt-1" },
          { domain: "TEXT", recordId: "mw:passage:1", title: "Source passage" },
        ]}
      />,
    )

    const link = screen.getByRole("link", { name: /Historical event/ })
    expect(link).toHaveAttribute("href", "#evt-1")
    expect(link).toHaveAttribute("data-domain", "EVENT")
    expect(screen.getByText("Source passage").closest("article")).toHaveAttribute("data-domain", "TEXT")
  })
})

describe("WorkflowStrip", () => {
  it("renders the five-step method navigation", () => {
    render(<WorkflowStrip />)
    const nav = screen.getByRole("navigation", { name: "MoonWitness method" })
    expect(nav).toBeInTheDocument()
    expect(screen.getAllByRole("link")).toHaveLength(5)
    expect(screen.getByRole("link", { name: /01 \/ Observe/ })).toHaveAttribute("href", "#observe")
  })
})

describe("page templates", () => {
  it("renders AuthLayout, ListPage, DetailPage, DashboardPage, and SplitViewPage slots", () => {
    render(
      <>
        <AuthLayout title="Sign in" description="Workspace auth" footer="Protected">
          <span>Auth form</span>
        </AuthLayout>
        <ListPage title="Cases"><span>List body</span></ListPage>
        <DetailPage title="Case Detail" footer="Trail footer"><span>Detail body</span></DetailPage>
        <DashboardPage title="Overview"><span>Dashboard body</span></DashboardPage>
        <SplitViewPage title="Review" primary={<span>Primary pane</span>} secondary={<span>Secondary pane</span>} />
      </>,
    )

    expect(screen.getByRole("heading", { name: "Sign in" })).toBeInTheDocument()
    expect(screen.getByText("List body").closest("[data-slot='list-page']")).toBeInTheDocument()
    expect(screen.getByText("Detail body").closest("[data-slot='detail-page']")).toBeInTheDocument()
    expect(screen.getByText("Dashboard body").closest("[data-slot='dashboard-page']")).toBeInTheDocument()
    const splitView = screen.getByText("Primary pane").closest("[data-slot='split-view-page']")
    expect(splitView).toBeInTheDocument()
    expect(splitView).toHaveClass("mw-density-card")
    expect(splitView).toContainElement(screen.getByText("Secondary pane"))
    const splitGrid = splitView?.querySelector(".mw-density-gap.grid")
    expect(splitGrid).toBeInTheDocument()
  })

  it("applies Visual System V2 personality and density on ApplicationShell", () => {
    const { container, rerender } = render(
      <ApplicationShell
        activeResource="dashboard"
        breadcrumbs={[{ label: "Dashboard" }]}
        surfacePersonality="forensic"
        densityMode="compact"
      >
        <span>Shell content</span>
      </ApplicationShell>,
    )
    const shell = container.querySelector(".mw-platform")
    expect(shell).toHaveAttribute("data-surface-personality", "forensic")
    expect(shell).toHaveAttribute("data-density", "compact")

    rerender(
      <ApplicationShell
        activeResource="dashboard"
        breadcrumbs={[{ label: "Dashboard" }]}
        surfacePersonality="cinematic"
        densityMode="editorial"
      >
        <span>Shell content</span>
      </ApplicationShell>,
    )
    expect(shell).toHaveAttribute("data-surface-personality", "cinematic")
    expect(shell).toHaveAttribute("data-density", "editorial")
  })

  it("preserves personality density when the consumer does not set a density mode", () => {
    const { container } = render(
      <ApplicationShell activeResource="dashboard" breadcrumbs={[]} surfacePersonality="operator">
        <span>Shell content</span>
      </ApplicationShell>,
    )
    const shell = container.querySelector(".mw-platform")
    expect(shell).toHaveAttribute("data-surface-personality", "operator")
    expect(shell).not.toHaveAttribute("data-density")
  })
})

describe("WebStats and ObservatoryFooter", () => {
  it("renders detailed and compact telemetry from a mocked endpoint", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify(sampleStats), { status: 200 })),
    )

    const { rerender } = render(
      <WebStats domain="moonwitness.biz.id" apiHost="https://mock.local" autoTrack={false} variant="detailed" />,
    )
    expect(screen.getByText("Synchronizing observatory web stats...")).toBeInTheDocument()
    await waitFor(() => expect(screen.getByText("Live Web Analytics · moonwitness.biz.id")).toBeInTheDocument())
    expect(screen.getByText("1240")).toBeInTheDocument()

    rerender(
      <WebStats domain="moonwitness.biz.id" apiHost="https://mock.local" autoTrack={false} variant="compact" />,
    )
    await waitFor(() => expect(screen.getByText("OPERATIONAL")).toBeInTheDocument())
  })

  it("renders offline fallback when telemetry request fails", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("nope", { status: 503 })))
    render(<WebStats domain="moonwitness.biz.id" apiHost="https://mock.local" autoTrack={false} />)
    await waitFor(() => expect(screen.getByText(/Telemetry offline for/)).toBeInTheDocument())
  })

  it("renders ObservatoryFooter with customStats and hidden stats", () => {
    const { rerender } = render(
      <ObservatoryFooter domain="local.test" customStats={<span>Custom telemetry</span>} />,
    )
    expect(screen.getByText("Custom telemetry")).toBeInTheDocument()
    expect(screen.getByText("ROCKSOUL / PUBLIC WEB · local.test")).toBeInTheDocument()

    rerender(<ObservatoryFooter domain="local.test" showStats={false} />)
    expect(screen.queryByText("Custom telemetry")).not.toBeInTheDocument()
  })
})

describe("Form context guards", () => {
  it("throws a clear error when FormLabel is rendered outside FormField", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {})
    expect(() => render(<FormLabel>Orphan label</FormLabel>)).toThrow(
      "useFormField should be used within <FormField>",
    )
    spy.mockRestore()
  })

  it("renders linked field label, description, control, and message inside Form", () => {
    function SampleForm() {
      const form = useForm({ defaultValues: { title: "" } })
      return (
        <Form {...form}>
          <form>
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormDescription>Enter a short case title.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
      )
    }

    render(<SampleForm />)
    const input = screen.getByLabelText("Title")
    expect(input).toHaveAttribute("aria-invalid", "false")
    expect(screen.getByText("Enter a short case title.")).toBeInTheDocument()
  })
})
