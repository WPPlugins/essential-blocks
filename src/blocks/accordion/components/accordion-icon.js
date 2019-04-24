import React from "react";

const AccordionIcon = ({ icon, iconStyles }) => (
	<span className="eb-accordion-icon-wrapper" style={iconStyles.iconWrapper}>
		<span
			className={`${icon} eb-accordion-icon`}
			style={iconStyles.iconStyle}
		/>
	</span>
);
export default AccordionIcon;
