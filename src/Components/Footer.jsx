import React from 'react'

const Footer = () => {   

    return (
        <div>
            <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
                <nav  >
                    <h6 className="footer-title">NEWS</h6>
                    <navLink className="link link-hover">Technology</navLink>
                    <navLink className="link link-hover">Business</navLink>
                    <navLink className="link link-hover">Sports</navLink>
                    <navLink className="link link-hover">Entertainment</navLink>
                    <navLink className="link link-hover">Health</navLink>
                    <navLink className="link link-hover">Science</navLink>
                </nav>
                <nav>
                    <h6 className="footer-title">Company</h6>
                    <a className="link link-hover">About us</a>
                    <a className="link link-hover">Contact</a>
                    <a className="link link-hover">Jobs</a>
                    <a className="link link-hover">Press kit</a>
                </nav>
                <nav>
                    <h6 className="footer-title">Legal</h6>
                    <a className="link link-hover">Terms of use</a>
                    <a className="link link-hover">Privacy policy</a>
                    <a className="link link-hover">Cookie policy</a>
                </nav>
            </footer>
        </div>
    )
}

export default Footer
