import React, { useState,useEffect,useRef, useContext } from "react";
import Image1 from "../Assets/Image1.webp";
import Image2 from "../Assets/Image2.webp";
import Image3 from "../Assets/Image3.webp";
import Image4 from "../Assets/Image4.webp";
import ChevronLeft from "../Icons/ChevronLeft";
import ChevronRight from "../Icons/ChevronRight";
import { Link } from "react-router-dom";
import { ThemeContext } from "../ThemeContext/Theme";


let imagesArray = [
    { uri: Image1, slug: "groceries" },
  { uri: Image2, slug: "beauty" },
  { uri: Image3, slug: "mens-shirts" },
  { uri: Image4, slug: "smartphones" },
    ];

const Carousel = () => {
  const {isLightTheme} = useContext(ThemeContext);
  const [index, setIndex] = useState(0);

  const handleRightButton = () => {
    if (index == imagesArray.length - 1) {
      setIndex(0);
    } else {
      setIndex(index + 1);
    }
  };

  const timerId = useRef(null);

  const handleLeftButton = () => {
    if (index == 0) {
      setIndex(imagesArray.length - 1);
    } else {
      setIndex(index - 1);
    }
  };

 function startInterval() {
    if (timerId.current) {
      clearInterval(timerId.current);
    }
    timerId.current = setInterval(function () {
      setIndex((preIndex) => {
        if (preIndex == imagesArray.length - 1) {
          return 0;
        } else {
          return preIndex + 1;
        }
      });
    }, 3000);
  }
    const handleMouseEnter= ()=>{
         if(timerId.current){
            clearInterval(timerId.current);
         }
    }
    const handleMouseLeave= ()=>{
        startInterval();
    }

  useEffect(() => {
    startInterval();
  }, []);



  return (
    <div  onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
    className="w-screen h-[60vh] relative">
      <Link
             to={`/category/${imagesArray[index].slug}`} >
      <img className="h-full w-full " src={imagesArray[index].uri} alt="" />
      </Link>
      <div
        onClick={handleLeftButton}
         className={`absolute top-[50%] ${isLightTheme() ? "bg-white" : "bg-black"} p-2 rounded-md`}
      >
      <ChevronLeft fill={isLightTheme() ? "black" : "white"} />
      </div>
      <div
        onClick={handleRightButton}
        className={`absolute top-[50%] right-0 ${isLightTheme() ? "bg-white" : "bg-black"} p-2 rounded-md`}
      >
        <ChevronRight fill={isLightTheme() ? "black" : "white"}  />
      </div>

      <div className="absolute bottom-0 left-[50%] translate-x-[-50%] flex gap-2">
        {imagesArray.map((item, i) => {
          return (
            <div
              key={item.uri}
              className={`w-3 h-3 rounded-full ${index == i ? "bg-black" : "bg-white"} border-2 border-black`}
                onClick={() =>{setIndex(i); startInterval()}}
              
            ></div>
          );
        })}
      </div>
    </div>
  );
};

export default Carousel;