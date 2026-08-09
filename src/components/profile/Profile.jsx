import person from "@assets/images/profile/about-photo.jpeg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import SocialMedia from "@components/common/social-media/SocialMedia";
// To re-enable the "Download CV" button below, also import:
// import { faDownload } from "@fortawesome/free-solid-svg-icons";


const Profile = () => {
  return (
    <div
      className={`relative mx-4 xxl:mx-0.5 -bottom-20 lg:-bottom-28 z-10 rounded-2xl bg-white drop-shadow-2xl max-xl:mb-5 shadow-white xl:p-28 lg:p-20 md:p-16 sm:p-10 p-4`}
      id="profile"
    >
      <div className="flex max-md:flex-col justify-between items-center gap-4">
        {/* Profile image */}
        <div className="xxl:max-w-106 w-auto h-auto xxl:max-h-126">
          <div className="max-w-106 h-117 object-fill overflow-hidden rounded-xl">
            <img
              className="bg-soft-white h-[120%] object-cover"
              src={person}
              alt=""
            />
          </div>
          {/* Social media section */}
          <div className="relative bottom-9">
            <div className="flex justify-center">
              <div className="px-6 max-w-66 py-3 z-50 text-center bg-white rounded-[8px] center shadow-2xl drop-shadow-2xl shadow-white">
                <SocialMedia />
              </div>
            </div>
          </div>
        </div>

        <div className="max-sm:w-full w-[55rem]">
          <h2
            className={`text-2xl xxs:text-3xl sm:text-4xl lg:text-[38px] text-[min(24px,38px)] max-md:text-center font-semibold mb-8`}
          >
            I am <span className="bg-highlight"> Data </span>{" "} Enthusiast
          </h2>
          <div
            className={`text-sm xs:text-base lg:text-xl font-normal max-md:text-center text-gray-600`}
          >
            <p className={`text-justify`}>
             A Data Science graduate from the Sumatra Institute of Technology
             with experience in data science, data analytics, business intelligence,and machine learning. 
             Passionate about solving problems and creating data-driven solutions.
            </p>
            <p className="mt-3 text-justify">
               I am realistic, never give up, have a high curiosity, and strive to 
               achieve the goals of this ambition to produce optimal results.
            </p>
          </div>
          <div className="mt-4 flex max-md:justify-center">
            <a
              className="btn xxs:btn-lg px-6 max-xs:px-2 xxs:py-3 btn-primary text-xs xxs:text-[14px] sm:text-[16px] flex items-center gap-2"
              href="https://github.com/Ghozialvin?tab=repositories"
              target="_blank"
               rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faGithub} />
              My Github
            </a>
            {/* <a
              className={`btn xxs:btn-lg px-6 max-xs:px-2 xxs:py-3 hover:border-picto-primary bg-white duration-300 transition-all hover:text-picto-primary  ms-4 text-xs xxs:text-[14px] sm:text-[16px]`}
              href="#!"
            >
              <FontAwesomeIcon icon={faDownload} /> Download CV
            </a> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
