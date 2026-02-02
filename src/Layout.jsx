import React from "react";
import Heade from './components/header/heade'
import Foote from './components/footers/foote'
import { Outlet } from "react-router-dom";

function Layout() {
    return (
        <>
        <Heade />
        <Outlet />
        <Foote />
        </>
    )
}
export default Layout