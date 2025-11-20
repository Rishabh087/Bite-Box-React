import { Component } from "react";
import { Outlet } from "react-router-dom";

class About extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0,
            count1: 1,
        };
    }
    async componentDidMount() {
        const data = await fetch("");
        const json = await data.json();
    }
    render() {
        return (
            <div className="flex flex-col items-center py-12 px-4 bg-slate-300 min-h-[50vh]">
                <div className="w-full max-w-4xl bg-slate-400 rounded-xl shadow-2xl p-8 md:p-10 border border-orange-400">
                    <h1 className="text-3xl font-bold text-black mb-6 text-center">
                        About the Developer & Project
                    </h1>
                    <p className="text-black leading-relaxed text-lg mb-6">
                        I’m Rishabh Pandey, a student deeply passionate about technology and
                        software development, and this Swiggy Clone is a project I created
                        to explore how real-world web applications are built. Using React, I
                        structured the app with clean, reusable components, and styled
                        everything with Tailwind CSS to achieve a fast, modern, and fully
                        responsive UI. The project includes features like a dynamic search
                        box to filter restaurants, a functional cart system for adding and
                        removing items, and smooth navigation across the entire app.
                        Throughout building this clone, I gained hands-on experience in
                        state management, API integration concepts, UI/UX flow, and
                        designing scalable front-end architecture. This project reflects my
                        curiosity, my commitment to learning, and my excitement for building
                        real applications that not only work well but also offer a great
                        user experience.
                    </p>
                    <div className="border-t border-black pt-4 text-sm text-center">
                        <h4 className="text-black font-semibold mb-1">
                            Developer: Rishabh Pandey
                        </h4>
                        <p className="text-gray-400"></p>
                    </div>
                </div>
                <Outlet />
            </div>
        );
    }
}

export default About;
