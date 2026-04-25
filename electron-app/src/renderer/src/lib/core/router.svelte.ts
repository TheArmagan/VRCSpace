export type IRoute = {
  title: string;
  component: () => Promise<{ default: any }>;
};

export type ICurrentRoute = {
  route: string;
  params: Record<string, string>;
  component: any;
  data: any;
};

const routes = {
  "/": {
    title: "Home",
    component: () => import("../../pages/Home.svelte")
  },
  "/404": {
    title: "404 - Not Found",
    component: () => import("../../pages/404.svelte")
  }
}

const state = $state<{ currentRoute: ICurrentRoute }>({
  currentRoute: {
    route: "/",
    params: {},
    component: null,
    data: null
  }
});

export function buildHashUrl(route: string, params: Record<string, string> = {}): string {
  const url = new URL(route, "http://router.local");
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });
  return "#" + url.pathname + url.search;
}

let isInitialized = false;

const onHashChange = async () => {
  const hash = window.location.hash.slice(1) || "/";
  const url = new URL(hash, "http://router.local");
  const route = url.pathname;
  const params = Object.fromEntries(url.searchParams.entries());
  const routeConfig = routes[route];
  console.log("Navigating to:", route, "with params:", params);

  if (routeConfig) {
    const componentModule = await routeConfig.component();
    state.currentRoute = {
      route,
      params,
      component: componentModule.default,
      data: null
    };
  } else {
    window.location.hash = buildHashUrl("/404", { route });
    onHashChange(); // Trigger the 404 route
  }
};

const onHoverElement = (event: MouseEvent) => {
  const target = event.target as HTMLElement;
  const preloadElement = target.closest("[data-preload]") as HTMLElement | null;
  if (preloadElement) {
    const route = preloadElement.getAttribute("data-preload");
    if (route && routes[route]) {
      routes[route].component();
    }
  }
}

export const navigateTo = (route: string, params: Record<string, string> = {}) => {
  window.location.hash = buildHashUrl(route, params);
};


export function initRouter(): void {
  if (isInitialized) return;
  isInitialized = true;

  window.addEventListener('hashchange', onHashChange);
  window.addEventListener('mouseover', onHoverElement);
  onHashChange(); // Initialize the router on page load
}

export function destroyRouter(): void {
  if (!isInitialized) return;
  isInitialized = false;

  window.removeEventListener('hashchange', onHashChange);
  window.removeEventListener('mouseover', onHoverElement);
}

export const router = {
  get currentRoute() {
    return state.currentRoute;
  },
  routes,
  navigateTo
}