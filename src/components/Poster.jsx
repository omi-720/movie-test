export default function Poster({src,alt,size}){
    const sizeClass =
    size === "small" ? "poster--sm" :
    size === "large" ? "poster--lg" :
    "poster--md";
     return (
        <>
         <img src={src} alt={alt} className={`poster ${sizeClass}`}  />
         
        </>
     )
}