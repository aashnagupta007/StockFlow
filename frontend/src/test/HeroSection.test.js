import React from "react";
import {getByAltText, render, screen} from "@testing-library/react";
import "@testing-library/jest-dom";
import HeroSection from "../landing_page/home/HeroSection";

//test suite
describe("Hero Component", ()=> {
    /* test('renders correctly', async () => {
        await render(<Intro />);
        expect(screen.toJSON()).toMatchSnapshot();
    }); */

    test("renders hero image", ()=> {
        //test logic
        render(<HeroSection/>);
        const heroImg = screen.getByAltText("Hero");
        expect(heroImg).toBeInTheDocument(); //what we expect
        expect(heroImg).toHaveAttribute("src", "media/images/homehero.jpg");
    });

    test("renders signup button", ()=> {
        //test logic
        render(<HeroSection/>);
        const signupBtn = screen.getByRole("button", {name: "Sign Up"});
        expect(signupBtn).toBeInTheDocument(); //what we expect
        expect(signupBtn).toHaveClass("btn btn-primary m-3 px-4 px-md-5 py-2 mt-2 mx-auto");
    });

    test("redirects to dashboard signup page on click", () => {
        render(<HeroSection />);

        const signupBtn = screen.getByRole("button", { name: "Sign Up" });

        delete window.location;
        window.location = { href: "" };

        signupBtn.click();

        expect(window.location.href).toBe("http://localhost:3000/signup");
    });
})