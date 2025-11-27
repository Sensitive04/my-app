import { twMerge } from "tailwind-merge";

interface Props{
    amount:number;
    className?:string;
}

const FormattedPrice = ({amount,className}:Props ) => {
  const priceFotmat = new Number(amount).toLocaleString('en-US',{
    style:'currency',
    currency:'MMK',
    minimumFractionDigits:0,
  });
  return (
    <span className={twMerge("text-base font-semibold",className)}>{[priceFotmat]}</span>
  )
}

export default FormattedPrice
