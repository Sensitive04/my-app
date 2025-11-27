import { Image } from "sanity";

export interface BannerData {
    _id:string;
    _type: string;
    _createdAt:string;
    _updatedAt:string;
    _rev:string;
    image:{
        type:string;
        asset:{
            _ref:string;
            _type:string;
        };
    };
    title:string;
    subtitle:string;
    Description:string;
    Price:number;
    buttonText:string;
    }

type ImageAsset = {
    _type:Image;
    asset:{
        _ref:string;
        _type:string;
    };
}
type slug={
    current:string;
    _type:slug;
}
type Category={
    _id:string;
    _name:string;
}

export interface ProductData{
    _id:string;
    title:string;
    _type:string;
    _createdAt:string;
    _updatedAt:string;
    _rev:string;
    name:string;
    slug:slug;
    price:number;
    image:ImageAsset[];
    category:Category[];
    bramd:string;
    rawPrice:number;
    newArrival?:boolean;
    bestSeller?:boolean;
    featured?:boolean;
}


