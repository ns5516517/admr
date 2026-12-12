import Campaign from "@/components/home/campaign";
import Locations from "@/components/home/locations";
import PageBanner from "@/components/shared/page-banner";

const ContactPage = () => {
	return (
		<>
			<PageBanner displayTitle="Contact Us" />
			<Locations className="bg-background" />
			<Campaign />
		</>
	);
};

export default ContactPage;
