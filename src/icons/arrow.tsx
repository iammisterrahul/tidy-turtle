import React from "react";

const Arrow = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      id="Layer_2"
      data-name="Layer 2"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      width={20}
      height={20}
      viewBox="0 0 22.55 22.55"
    >
      <defs>
        <style>{`
      .cls-1 {
        fill: #211e1f;
      }

      .cls-2 {
        fill: #fff;
      }
    `}</style>
      </defs>
      <g id="Layer_1-2" data-name="Layer 1">
        <g>
          <circle className="cls-1" cx="11.28" cy="11.28" r="11.28" />
          <path
            className="cls-2"
            d="M11.9,6.4l-.02.02c-.38.37-.38.98,0,1.35l2.52,2.54H6c-.53,0-.96.43-.96.96h0c0,.53.43.96.96.96h8.4l-2.52,2.54c-.37.38-.37.98,0,1.35l.02.02c.37.37.98.37,1.35,0l3.98-3.98c.18-.18.28-.42.28-.68v-.43c0-.25-.1-.5-.28-.68l-3.98-3.98c-.37-.37-.97-.37-1.35,0Z"
          />
        </g>
      </g>
    </svg>
  );
};

export default Arrow;
