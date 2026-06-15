import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router"

function RootDocument() {
    return (
        <html lang="en">
            <head>
                <HeadContent />
            </head>
            <body>
                <Outlet />
                <Scripts />
            </body>
        </html>
    )
}

export const Route = createRootRoute({
    component: RootDocument,
})
