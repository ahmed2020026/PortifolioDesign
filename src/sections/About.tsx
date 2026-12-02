import { Button } from "@/components/ui/button"
import { Title } from "@/components/ui/Title"

export const About = () => {
    return (
        <section id="about" className={`flex section justify-center items-center py-20 px-4 dark:bg-gray-900 dark:text-white bg-gray-50 text-gray-800`} >
            <div className="container text-center max-w-3xl">

                <div data-aos="fade-down">
                    <Title title='About Me' />
                </div>

                <div data-aos="fade-up">
                    <div className={`text-base leading-relaxed tracking-wide duration-150 dark:text-gray-300/80 text-gray-700/80`}>
                        <p className="mb-4 ">
                            Hi! I’m Ahmed Samir, a passionate Front-End Developer who loves creating
                            modern, responsive, and user-friendly web interfaces.
                        </p>

                        <p className="mb-4">
                            I focus on writing clean code, ensuring high performance, and following
                            best practices to deliver a perfect UI experience.
                        </p>

                        <p className="mb-4">
                            With solid experience in technologies like HTML, CSS, JavaScript, Bootstrap,
                            Tailwind CSS, React, jQuery, and Redux Toolkit, I turn ideas into elegant,
                            functional, and accessible web applications.
                        </p>

                        <p>
                            I’m always looking to learn new tools, enhance my skills, and build impactful
                            digital experiences that make a difference.
                        </p>
                    </div>
                </div>


                {/* الأزرار */}
                <div data-aos="fade-up" data-aos-delay="200" className="flex justify-center items-center gap-1.5 mt-10">
                    <Button
                        size="default"
                        onClick={() => {
                            const link = document.createElement("a");
                            link.href = "https://drive.google.com/file/d/1UTE-AyH1f9Ml-ncPsyW_aZANkxRp3Hax/view?usp=drivesdk";
                            link.download = "Ahmed_Samir_Mustafa_CV_final.pdf";
                            link.click();
                        }}
                        aria-label="Download Ahmed Samir CV in PDF format"
                        className="bg-blue-600 text-white cursor-pointer hover:bg-blue-700"
                    >
                        Download CV
                    </Button>
                    <Button
                        size="default"
                        onClick={() =>
                            window.open(
                                "https://drive.google.com/file/d/1UTE-AyH1f9Ml-ncPsyW_aZANkxRp3Hax/view?usp=drivesdk",
                                "_blank"
                            )
                        }
                        aria-label="View Ahmed Samir CV in PDF format"
                        className="bg-blue-600 text-white cursor-pointer hover:bg-blue-700"
                    >
                        View CV
                    </Button>
                </div>
            </div>
        </section>
    )
}
