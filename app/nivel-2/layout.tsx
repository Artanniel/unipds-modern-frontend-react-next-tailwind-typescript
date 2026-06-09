import ContadorProvider from "@/app/nivel-2/ContadorContext";

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return <ContadorProvider>{children}</ContadorProvider>;
}