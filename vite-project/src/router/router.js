import { Router } from "@vaadin/router";

const oulet = document.getElementById("app");

const router = new Router(oulet);

router.setRoutes([
  {
    path: "/",
    component: "home-page",
  },
  {
    path: "/gallery",
    component: "gallery-page",
  },
  {
    path: "/direction",
    component: "direction-page",
  },
  {
    path: "/contact",
    component: "contact-page",
  },
  {
    path: "/blog",
    component: "blog-page",
  },
  {
    path: "(.*)",
    redirect: "/",
  },
]);

export { router };