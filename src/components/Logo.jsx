export default function Logo({ className = "w-10 h-10" }) {
  return (
    <img 
    src="https://media.licdn.com/dms/image/v2/D560BAQFurPwIRNxb2A/company-logo_200_200/B56ZsHdw9pHIAU-/0/1765356802715?e=1767225600&v=beta&t=329gkWnbj6ndz3_BolSY28YRBUCHmJUjqKB61-bLu68"      alt="Jhilmil Homecare Logo" 
      className={`${className} object-contain`}
      onError={(e) => {
        // Fallback to SVG if image fails to load
        e.target.style.display = 'none';
      }}
    />
  );
}

