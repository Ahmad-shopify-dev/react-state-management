import React, { useState } from 'react';
import {
    LayoutDashboard,
    BarChart3,
    Users,
    Settings,
    ShoppingBag,
    Menu,
    Sun,
    Moon,
    Bell,
    Search,
    User
} from 'lucide-react';

// Shadcn UI Components Imports
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { create } from 'zustand';


const usePopulationData = create((set) => ({
    population: 0,
    increasePopulation: () => set((state) => ({population: state.population + 1000})),
    resetPopulation: () => set((state) => ({population: 0})),
}))

const useThemeContext = create((set) => ({
    theme: false,
    themeSwitch: () => set((state) => ({theme: !state.theme}))
}));


export default function Dashboard() {
    // const [darkMode, setDarkMode] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const darkMode = useThemeContext(state => state.theme);
    const toggleDarkMode = useThemeContext(state => state.themeSwitch);

    const population = usePopulationData(state => state.population);

    const updatePopulationHandler = usePopulationData(state => state.increasePopulation);

    const resetPopulationHandler = usePopulationData(state => state.resetPopulation)

    return (
        // Shadcn base theme toggling context
        <div className={`${darkMode ? 'dark' : ''} min-h-screen bg-background text-foreground flex transition-colors duration-300`}>

            {/* SIDEBAR (Using Shadcn border & card styling primitives) */}
            <aside className={`${sidebarOpen ? 'w-60' : 'w-16'} bg-card border-r flex flex-col justify-between transition-all duration-300 ease-in-out fixed h-full z-20`}>
                <div>
                    {/* Logo / Header */}
                    <div className="h-16 flex items-center justify-between px-4 border-b">
                        {sidebarOpen && <span className="font-bold text-lg tracking-tight">Acme Corp</span>}
                        {/* Shadcn Ghost Button */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="ml-auto">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="p-3 space-y-1">
                        <SidebarLink className='flex items-center gap-2 w-full' icon={<LayoutDashboard className="h-5 md:m-1 w-5 inline-flex" />} label="Dashboard" active={true} isOpen={sidebarOpen} />
                        <SidebarLink className='flex items-center gap-2 w-full' icon={<ShoppingBag className="h-5 md:m-1 w-5 inline-flex" />} label="Products" active={false} isOpen={sidebarOpen} />
                        <SidebarLink className='flex items-center gap-2 w-full' icon={<Users className="h-5 md:m-1 w-5 inline-flex" />} label="Customers" active={false} isOpen={sidebarOpen} />
                        <SidebarLink className='flex items-center gap-2 w-full' icon={<BarChart3 className="h-5 md:m-1 w-5 inline-flex" />} label="Analytics" active={false} isOpen={sidebarOpen} />
                        <SidebarLink className='flex items-center gap-2 w-full' icon={<Settings className="h-5 md:m-1 w-5 inline-flex" />} label="Settings" active={false} isOpen={sidebarOpen} />
                    </nav>
                </div>

                {/* Sidebar Footer with Shadcn Dropdown for User Profile */}
                <div className="p-4 border-t flex items-center gap-3">
                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <span variant="ghost" className="w-full flex justify-start gap-3 px-2 h-12">
                                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-medium flex-shrink-0">
                                    U
                                </div>
                                {sidebarOpen && (
                                    <div className="flex flex-col items-start overflow-hidden text-left">
                                        <span className="text-sm font-medium truncate w-32">User Name</span>
                                        <span className="text-xs text-muted-foreground truncate w-32">user@example.com</span>
                                    </div>
                                )}
                            </span>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuLabel>My Account</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem><User className="mr-2 h-4 w-4" /> Profile</DropdownMenuItem>
                            <DropdownMenuItem><Settings className="mr-2 h-4 w-4" /> Settings</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">Log out</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </aside>

            {/* MAIN CONTENT AREA */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'pl-64' : 'pl-16'}`}>

                {/* TOP NAVBAR */}
                <header className="h-16 border-b bg-card/50 backdrop-blur flex items-center justify-between px-6 sticky top-0 z-10">

                    {/* Shadcn Input Component */}
                    <div className="relative w-64 max-w-xs hidden sm:block">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search..."
                            className="pl-8 h-9"
                        />
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-2 ml-auto">
                        {/* Notification Button using Shadcn Ghost */}
                        <Button variant="ghost" size="icon" className="relative">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
                        </Button>

                        {/* Dark/Light Mode Toggle using Shadcn Ghost */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleDarkMode}
                            aria-label="Toggle Theme"
                        >
                            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </Button>
                    </div>
                </header>

                {/* DASHBOARD BODY */}
                <main className="flex-1 p-6 space-y-6 bg-muted/20">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                        <p className="text-muted-foreground">Welcome back! Here is your platform summary.</p>

                        <h2>Population: {population}</h2>
                        <div className="flex gap-2 items-center">
                            <button onClick={updatePopulationHandler} className='bg-black text-white rounded-sm p-2 w-max'>Update</button>
                            <button onClick={resetPopulationHandler} className='bg-black text-white rounded-sm p-2 w-max'>Reset</button>
                        </div>
                    </div>

                    {/* STATS CARDS GRID (Using Shadcn Card Component) */}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <StatCard title="Total Revenue" value="$45,231.89" description="+20.1% from last month" />
                        <StatCard title="Subscriptions" value="+2,350" description="+180.1% from last month" />
                        <StatCard title="Sales" value="+12,234" description="+19% from last month" />
                        <StatCard title="Active Now" value="+573" description="+201 since last hour" />
                    </div>

                    {/* PLACEHOLDER FOR CHARTS / TABLES (Using Shadcn Cards) */}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">

                        <Card className="col-span-4">
                            <CardHeader>
                                <CardTitle>Overview</CardTitle>
                                <CardDescription>Monthly performance analytics.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[240px] flex items-center justify-center border-2 border-dashed rounded-lg text-muted-foreground text-sm">
                                    [ Chart Component Goes Here ]
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="col-span-3">
                            <CardHeader>
                                <CardTitle>Recent Sales</CardTitle>
                                <CardDescription>You made 265 sales this month.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[240px] flex items-center justify-center border-2 border-dashed rounded-lg text-muted-foreground text-sm">
                                    [ Sales List Goes Here ]
                                </div>
                            </CardContent>
                        </Card>

                    </div>
                </main>

            </div>
        </div>
    );
}

// Sidebar Link Component (Shadcn Button variant logic)
function SidebarLink({ icon, label, active, isOpen }) {
    return (
        <Button
            variant={active ? "default" : "ghost"}
            className={`w-full flex justify-start gap-3 px-3 ${!isOpen && "justify-center p-0"}`}
        >
            <a href="#">
                {icon}
                {isOpen && <span className="truncate">{label}</span>}
            </a>
        </Button>
    );
}

// Stat Card Component using Shadcn Card Primitives
function StatCard({ title, value, description }) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <p className="text-xs text-muted-foreground pt-1">{description}</p>
            </CardContent>
        </Card>
    );
}