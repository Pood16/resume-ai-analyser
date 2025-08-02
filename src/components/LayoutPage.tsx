import Header from "./Header.tsx";
import {Outlet} from "react-router";

const LayoutPage = () => {
    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover">
            <Header />
            <Outlet />
        </main>
    )
}

export default LayoutPage;