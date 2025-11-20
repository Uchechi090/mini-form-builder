import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import type { LazyExoticComponent, ComponentType } from "react";

const CreateForms = lazy(
  () => import(/* webpackChunkName: "CreateForms" */ "@/pages/CreateForms/CreateForms")
);
const MyForms = lazy(
  () => import(/* webpackChunkName: "MyForms" */ "@/pages/MyForms")
);
const Analytics = lazy(
  () => import(/* webpackChunkName: "Analytics" */ "@/pages/Analytics")
);
const KnowledgeBase = lazy(
  () => import(/* webpackChunkName: "KnowledgeBase" */ "@/pages/KnowledgeBase")
);
const HelpAndSupport = lazy(
  () => import(/* webpackChunkName: "HelpSupport" */ "@/pages/HelpAndSupport")
);
const MyProfile = lazy(
  () => import(/* webpackChunkName: "MyProfile" */ "@/pages/MyProfile")
);
const FormView = lazy(
  () => import(/* webpackChunkName: "FormView" */ "@/pages/FormView")
);

type CustomRouteObject = RouteObject & {
  menu?: {
    label: string;
    icon: string;
  };
  Component?: LazyExoticComponent<ComponentType<any>>;
};

export const routes: CustomRouteObject[] = [
  {
    path: "/create-forms",
    Component: CreateForms,
  },
  {
    path: "/forms/:id",
    Component: FormView,
  },
  {
    path: "/profile",
    Component: MyProfile,
  },
  {
    index: true,
    menu: { label: "My Forms", icon: "" },
    path: "/",
    Component: MyForms,
  },
  {
    menu: { label: "Analytics", icon: "" },
    path: "/analytics",
    Component: Analytics,
  },
  {
    menu: { label: "Knowledge Base", icon: "" },
    path: "/knowledge-base",
    Component: KnowledgeBase,
  },
  {
    menu: { label: "Help & Support", icon: "" },
    path: "/help-support",
    Component: HelpAndSupport,
  },
];
