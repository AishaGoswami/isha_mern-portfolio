import { IconBrandGithub, IconBrandInstagram, IconBrandCodepen, IconBrandLinkedin } from "@tabler/icons-react";

const Social = () => {
    const socialLinks = [
        { link: "https://github.com/AishaGoswami", icon: IconBrandGithub },
        { link: "https://www.linkedin.com/in/isha-goswami-57baaa253", icon: IconBrandLinkedin },
        { link: "https://codepen.io/your-work", icon: IconBrandCodepen },
        { link: "https://www.instagram.com/ishagoswami146/", icon: IconBrandInstagram }
    ];

    return (
        <div className="flex text-white items-center gap-8 fixed bottom-32 -left-48 rotate-90">
            {socialLinks.map((social, index) => (
                <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-lg hover:text-[#64FFDA] hover:-translate-x-2 transition transform duration-300 ease-in-out"
                >
                    <social.icon className="-rotate-90" size={30} />
                </a>
            ))}
            <hr className="border-[2px] w-40 rounded-full bg-textColor border-textColor" />
        </div>
    );
};

export default Social;
