import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoute from "@/components/admin/ProtectedRoute";
import { Skeleton } from "@/components/common/Skeleton";
import HomeSkeleton from "@/components/public/HomeSkeleton";
import AdminSkeleton, { AdminContentSkeleton } from "@/components/admin/AdminSkeleton";

const Home = lazy(() => import("@/pages/Home"));
const SectionPage = lazy(() => import("@/pages/SectionPage"));
const AdminLogin = lazy(() => import("@/pages/admin/AdminLogin"));
const AdminLayout = lazy(() => import("@/layouts/AdminLayout"));
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));

// "/" on ghozialvin.github.io; follows Vite's `base` if the site is ever served from a subfolder.
const basename = import.meta.env.BASE_URL.replace(/\/+$/, "") || "/";

const sectionRoute = (section) => ({
  path: `/${section}`,
  element: (
    <Suspense fallback={<HomeSkeleton withNavbar />}>
      <SectionPage section={section} />
    </Suspense>
  ),
});

const LoginSkeleton = () => (
  <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
    <div className="w-full max-w-md space-y-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-8">
      <Skeleton tone="dark" className="mx-auto h-12 w-12 rounded-2xl" />
      <Skeleton tone="dark" className="mx-auto h-6 w-48" />
      <Skeleton tone="dark" className="h-11 w-full" />
      <Skeleton tone="dark" className="h-11 w-full" />
      <Skeleton tone="dark" className="h-11 w-full rounded-xl" />
    </div>
  </div>
);

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: (
        <Suspense fallback={<HomeSkeleton withNavbar />}>
          <Home />
        </Suspense>
      ),
    },
    ...["about", "projects", "experience", "education", "certifications"].map(sectionRoute),
    {
      path: "/admin/login",
      element: (
        <Suspense fallback={<LoginSkeleton />}>
          <AdminLogin />
        </Suspense>
      ),
    },
    {
      element: <ProtectedRoute />,
      children: [
        {
          element: (
            <Suspense fallback={<AdminSkeleton />}>
              <AdminLayout />
            </Suspense>
          ),
          children: [
            {
              path: "/admin",
              element: (
                <Suspense fallback={<AdminContentSkeleton />}>
                  <AdminDashboard />
                </Suspense>
              ),
            },
            {
              path: "/admin/certificates",
              element: (
                <Suspense fallback={<AdminContentSkeleton />}>
                  <AdminDashboard />
                </Suspense>
              ),
            },
            {
              path: "/admin/profile",
              element: (
                <Suspense fallback={<AdminContentSkeleton />}>
                  <AdminDashboard />
                </Suspense>
              ),
            },
            {
              path: "/admin/skills",
              element: (
                <Suspense fallback={<AdminContentSkeleton />}>
                  <AdminDashboard />
                </Suspense>
              ),
            },
            {
              path: "/admin/timeline",
              element: (
                <Suspense fallback={<AdminContentSkeleton />}>
                  <AdminDashboard />
                </Suspense>
              ),
            },
            {
              path: "/admin/messages",
              element: (
                <Suspense fallback={<AdminContentSkeleton />}>
                  <AdminDashboard />
                </Suspense>
              ),
            },
          ],
        },
      ],
    },
    {
      path: "*",
      element: <Navigate to="/" replace />,
    },
  ],
  { basename }
);
