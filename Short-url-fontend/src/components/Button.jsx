const Button = ({ text, link = "/", className, bgShow = true }) => {
  return (
    <a
      href={link}
      className={` ${
        bgShow ? "btn-linear" : "gradient-border"
      } py-4 px-11 font-primary-font text-xl text-second-text font-medium ${className}`}
    >
      {text}
    </a>
  );
};

export default Button;
