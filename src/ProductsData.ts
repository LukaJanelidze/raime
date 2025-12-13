export interface Product {
  id: string;
  name: string;
  userId: string;
  description: string;
  location: string;

  // Path (subCategory / subSubCategory are optional)
  category: string;
  subCategory?: string;    // ← optional, omit if the category has no subcategories
  subSubCategory?: string;    // ← optional, omit if the subcategory has no sub-subcategories

  price: number;
  phone: string;
  images: string[];
  storeId?: string;

  attributes: { [key: string]: string };
  likeANew?: boolean;

  // VIP flags (unchanged)
  isVIP?: boolean;
  vipExpiryDate?: string;
  isVIPPlus?: boolean;
  vipPlusExpiryDate?: string;
}

export const productsData: Product[] = [
  {
  "id": "1",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #5",
  "likeANew": true, 
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1,
  "isVIPPlus": true,
  "vipPlusExpiryDate": "2026-09-01T00:00:00Z",
},
  {
  "id": "2",
  "name": "პროდუქტი #2",
  "userId": "1",
  "isVIP": true,
  "vipExpiryDate": "2026-09-01T00:00:00Z",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ფოთი",
  "category": "მუსიკა",
  "subCategory": "მუსიკალური ინსტრუმენტები",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 1223.45
},
  {
  "id": "3",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
  {
  "id": "4",
  "name": "ნივთი #4",
  "userId": "1",
  "description": "ახალი",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 207.03
},
  {
  "id": "5",
  "name": "პროდუქტი #5",
  "userId": "1",
  "description": "ახალი",
  "location": "ბათუმი",
  "category": "მუსიკა",
  "subCategory": "მუსიკალური ინსტრუმენტები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 385.65
},
  {
  "id": "6",
  "name": "პროდუქტი #6",
  "userId": "1",
  "description": "ახალი",
  "location": "ფოთი",
  "category": "ტანსაცმელი",
  "subCategory": "მამაკაცი",
  "subSubCategory": "მამაკაცის კოსტუმები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "L",
    "მასალა": "ბამბა",
    "ბრენდი": "Zara"
  },
  "price": 221.82
},
  {
  "id": "7",
  "name": "ნივთი #7",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "თბილისი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 1903.69
},
  {
  "id": "8",
  "name": "პროდუქტი #8",
  "userId": "1",
  "description": "ახალი",
  "location": "თბილისი",
  "category": "მუსიკა",
  "subCategory": "მუსიკალური ინსტრუმენტები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 1596.35
},
  {
  "id": "9",
  "name": "ნივთი #9",
  "userId": "1",
  "description": "ახალი",
  "location": "ფოთი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 2582.23
},
  {
  "id": "10",
  "name": "პროდუქტი #10",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "რუსთავი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 323.19
},
  {
  "id": "11",
  "name": "პროდუქტი #11",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ფოთი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 1378.1
},
  {
  "id": "12",
  "name": "პროდუქტი #12",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "მუსიკა",
  "subCategory": "მუსიკალური ინსტრუმენტები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 1136.93
},
  {
  "id": "13",
  "name": "პროდუქტი #13",
  "userId": "1",
  "description": "მოქმედი",
  "location": "ქუთაისი",
  "category": "ტანსაცმელი",
  "subCategory": "მამაკაცი",
  "subSubCategory": "მამაკაცის კოსტუმები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "L",
    "მასალა": "ბამბა",
    "ბრენდი": "Zara"
  },
  "price": 615.63
},
  {
  "id": "14",
  "name": "პროდუქტი #14",
  "userId": "1",
  "description": "მოქმედი",
  "location": "ფოთი",
  "category": "ტანსაცმელი",
  "subCategory": "მამაკაცი",
  "subSubCategory": "მამაკაცის კოსტუმები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "L",
    "მასალა": "ბამბა",
    "ბრენდი": "Zara"
  },
  "price": 2552.23
},
  {
  "id": "15",
  "name": "პროდუქტი #15",
  "userId": "1",
  "description": "ახალი",
  "location": "ქუთაისი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 1591.09
},
  {
  "id": "16",
  "name": "პროდუქტი #16",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ფოთი",
  "category": "ტანსაცმელი",
  "subCategory": "მამაკაცი",
  "subSubCategory": "მამაკაცის კოსტუმები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "L",
    "მასალა": "ბამბა",
    "ბრენდი": "Zara"
  },
  "price": 1587.64
},
  {
  "id": "17",
  "name": "პროდუქტი #17",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 1014.27
},
  {
  "id": "18",
  "name": "პროდუქტი #18",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "რუსთავი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 4219.25
},
  {
  "id": "19",
  "name": "პროდუქტი #19",
  "userId": "1",
  "description": "ახალი",
  "location": "ქუთაისი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 2998.48
},
  {
  "id": "20",
  "name": "პროდუქტი #20",
  "userId": "1",
  "description": "ახალი",
  "location": "ბათუმი",
  "category": "ტანსაცმელი",
  "subCategory": "მამაკაცი",
  "subSubCategory": "მამაკაცის კოსტუმები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "L",
    "მასალა": "ბამბა",
    "ბრენდი": "Zara"
  },
  "price": 4556.18
},
  {
  "id": "21",
  "name": "პროდუქტი #21",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ბათუმი",
  "category": "მუსიკა",
  "subCategory": "მუსიკალური ინსტრუმენტები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 2626.91
},
  {
  "id": "22",
  "name": "პროდუქტი #22",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "რუსთავი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 4616.39
},
  {
  "id": "23",
  "name": "პროდუქტიiiiiiiiiiiiiii #23",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტიაააააააააა ააააააააააააააააააააააააააააააა ააააააააააააააააააააააააააააააააააააააააააააააა ააააააააააააააააააააააააააააააააააააააააააააააააააააააააააააააააააააააა აა აა ააააააააა ააააააააააააააა",
  "location": "ბათუმი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg",    
    "/images/grapes.jpg",
    "/images/cherry.jpg",
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GBnbbbbbbbbgggggggggggggggggggggbgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 4329.61
},
  {
  "id": "24",
  "name": "პროდუქტი #24",
  "userId": "1",
  "description": "ახალი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 157.82
},
  {
  "id": "25",
  "name": "პროდუქტი #25",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 1718.43
},
  {
  "id": "26",
  "name": "ნივთი #26",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 1522.71
},
  {
  "id": "27",
  "name": "პროდუქტი #27",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 3713.71
},
  {
  "id": "28",
  "name": "ნივთი #28",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტანსაცმელი",
  "subCategory": "მამაკაცი",
  "subSubCategory": "მამაკაცის კოსტუმები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "L",
    "მასალა": "ბამბა",
    "ბრენდი": "Zara"
  },
  "price": 3757.59
},
  {
  "id": "29",
  "name": "ნივთი #29",
  "userId": "1",
  "description": "ახალი",
  "location": "რუსთავი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 1477.73
},
  {
  "id": "30",
  "name": "პროდუქტი #30",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ბათუმი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 1226.67
},
  {
  "id": "31",
  "name": "ნივთი #31",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ქუთაისი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 1588.25
},
  {
  "id": "32",
  "name": "პროდუქტი #32",
  "userId": "1",
  "description": "ახალი",
  "location": "ბათუმი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 3183.91
},
  {
  "id": "33",
  "name": "პროდუქტი #33",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ბათუმი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 3414.95
},
  {
  "id": "34",
  "name": "პროდუქტი #34",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ბათუმი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 326.23
},
  {
  "id": "35",
  "name": "პროდუქტი #35",
  "userId": "1",
  "description": "ახალი",
  "location": "ქუთაისი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 4757.24
},
  {
  "id": "36",
  "name": "პროდუქტი #36",
  "userId": "1",
  "description": "მოქმედი",
  "location": "რუსთავი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 2814.35
},
  {
  "id": "37",
  "name": "ნივთი #37",
  "userId": "1",
  "description": "ახალი",
  "location": "ქუთაისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 1852.81
},
  {
  "id": "38",
  "name": "ნივთი #38",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 1691.05
},
  {
  "id": "39",
  "name": "პროდუქტი #39",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ბათუმი",
  "category": "ტანსაცმელი",
  "subCategory": "მამაკაცი",
  "subSubCategory": "მამაკაცის კოსტუმები",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "L",
    "მასალა": "ბამბა",
    "ბრენდი": "Zara"
  },
  "price": 929.53
},
  {
  "id": "40",
  "name": "პროდუქტი #40",
  "userId": "1",
  "description": "ახალი",
  "location": "ფოთი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 1730.45
},
  {
  "id": "41",
  "name": "პროდუქტი #41",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "მუსიკა",
  "subCategory": "მუსიკალური ინსტრუმენტები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3477.06
},
  {
  "id": "42",
  "name": "პროდუქტი #42",
  "userId": "1",
  "description": "ახალი",
  "location": "თბილისი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 2184.45
},
  {
  "id": "43",
  "name": "პროდუქტი #43",
  "userId": "1",
  "description": "ახალი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 4414.14
},
  {
  "id": "44",
  "name": "პროდუქტი #44",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ბათუმი",
  "category": "ტანსაცმელი",
  "subCategory": "მამაკაცი",
  "subSubCategory": "მამაკაცის კოსტუმები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "L",
    "მასალა": "ბამბა",
    "ბრენდი": "Zara"
  },
  "price": 4711.38
},
  {
  "id": "45",
  "name": "ნივთი #45",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ბათუმი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 2650.12
},
  {
  "id": "46",
  "name": "პროდუქტი #46",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ბათუმი",
  "category": "ტანსაცმელი",
  "subCategory": "მამაკაცი",
  "subSubCategory": "მამაკაცის კოსტუმები",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "L",
    "მასალა": "ბამბა",
    "ბრენდი": "Zara"
  },
  "price": 81.33
},
  {
  "id": "47",
  "name": "პროდუქტი #47",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 746.55
},
  {
  "id": "48",
  "name": "პროდუქტი #48",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "რუსთავი",
  "category": "ტანსაცმელი",
  "subCategory": "მამაკაცი",
  "subSubCategory": "მამაკაცის კოსტუმები",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "L",
    "მასალა": "ბამბა",
    "ბრენდი": "Zara"
  },
  "price": 2648.9
},
  {
  "id": "49",
  "name": "ნივთი #49",
  "userId": "1",
  "description": "მოქმედი",
  "location": "ფოთი",
  "category": "მუსიკა",
  "subCategory": "მუსიკალური ინსტრუმენტები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 1593.86
},
  {
  "id": "50",
  "name": "პროდუქტი #50",
  "userId": "1",
  "description": "ახალი",
  "location": "ფოთი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 2280.34
},
  {
  "id": "51",
  "name": "ნივთი #51",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ბათუმი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 594.84
},
  {
  "id": "52",
  "name": "ნივთი #52",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ბათუმი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 1197.48
},
  {
  "id": "53",
  "name": "პროდუქტი #53",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "რუსთავი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 1657.17
},
  {
  "id": "54",
  "name": "პროდუქტი #54",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ბათუმი",
  "category": "მუსიკა",
  "subCategory": "მუსიკალური ინსტრუმენტები",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 1130.38
},
  {
  "id": "55",
  "name": "პროდუქტი #55",
  "userId": "1",
  "description": "მოქმედი",
  "location": "ფოთი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 2048.62
},
  {
  "id": "56",
  "name": "ნივთი #56",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "ფოთი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 4525.67
},
  {
  "id": "57",
  "name": "ნივთი #57",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 3212.79
},
  {
  "id": "58",
  "name": "პროდუქტი #58",
  "userId": "1",
  "description": "ახალი",
  "location": "ბათუმი",
  "category": "მუსიკა",
  "subCategory": "მუსიკალური ინსტრუმენტები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 4244.03
},
  {
  "id": "59",
  "name": "პროდუქტი #59",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 4559.92
},
  {
  "id": "60",
  "name": "პროდუქტი #60",
  "userId": "1",
  "description": "ახალი",
  "location": "რუსთავი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 2551.03
},
  {
  "id": "61",
  "name": "პროდუქტი #61",
  "userId": "1",
  "description": "შესანიშნავი ვარიანტია",
  "location": "რუსთავი",
  "category": "ტანსაცმელი",
  "subCategory": "მამაკაცი",
  "subSubCategory": "მამაკაცის კოსტუმები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "L",
    "მასალა": "ბამბა",
    "ბრენდი": "Zara"
  },
  "price": 876.39
},
  {
  "id": "62",
  "name": "პროდუქტი #62",
  "userId": "1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ქუთაისი",
  "category": "მუსიკა",
  "subCategory": "მუსიკალური ინსტრუმენტები",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 598.24
},
  {
  "id": "63",
  "name": "ნივთი #63",
  "userId": "1",
  "description": "მოქმედი",
  "location": "ბათუმი",
  "category": "სპორტი",
  "subCategory": "ფეხბურთი",
  "subSubCategory": "ბუცები",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "42"
  },
  "price": 1084.36
},
  {
  "id": "64",
  "name": "ნივთი #64",
  "userId": "1",
  "description": "ახალი",
  "location": "ბათუმი",
  "category": "ტანსაცმელი",
  "subCategory": "მამაკაცი",
  "subSubCategory": "მამაკაცის კოსტუმები",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ზომა": "L",
    "მასალა": "ბამბა",
    "ბრენდი": "Zara"
  },
  "price": 4117.93
},
  {
  "id": "65",
  "name": "პროდუქტი #65",
  "userId": "1",
  "description": "ახალი",
  "location": "ქუთაისი",
  "category": "მუსიკა",
  "subCategory": "მუსიკალური ინსტრუმენტები",
  "phone": "577 11 22 33",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 84.81
},
 {
  "id": "100",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "101",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "102",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "103",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "104",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "105",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "106",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "107",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "108",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "109",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "110",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "111",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "112",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "113",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "114",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "115",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "116",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "117",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66,
},
 {
  "id": "118",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},
 {
  "id": "119",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},

 {
  "id": "120",
  "name": "პროდუქტი #3",
  "userId": "1",
  "description": "მოქმედი",
  "location": "თბილისი",
  "category": "ტექნიკა",
  "subCategory": "კომპიუტერული ტექნიკა",
  "subSubCategory": "ლეპტოპი",
  "phone": "599 78 90 12",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {
    "ბრენდი": "Lenovo",
    "HDD": "არა",
    "HDD მოცულობა": "0GB",
    "SSD": "კი",
    "SSD მოცულობა": "512GB",
    "ნოუთბუქის სახეობა": "ულტრაბუქი",
    "კლავიატურის განათებით": "კი",
    "ეკრანის ზომა": "15.6''",
    "ოპერაციული სისტემა": "Windows 11"
  },
  "price": 546.66
},

  {
  "id": "121",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1
},

  {
  "id": "122",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1
},

  {
  "id": "123",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1
},

  {
  "id": "124",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1
},

  {
  "id": "125",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1
},

  {
  "id": "126",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1
},

  {
  "id": "127",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1
},

  {
  "id": "128",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1
},

  {
  "id": "129",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1
},

  {
  "id": "130",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1
},

  {
  "id": "132",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1,
  "likeANew": true, 
},

  {
  "id": "133",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1
},

  {
  "id": "134",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1,
  "likeANew": true, 
},

  {
  "id": "135",
  "storeId": "1",
  "userId": "1",
  "name": "პროდუქტი #1",
  "description": "ძალიან კარგი მდგომარეობა",
  "location": "ფოთი",
  "category": "გადასაადგილებელი საშუალება",
  "subCategory": "ველოსიპედი",
  "phone": "555 12 34 56",
  "images": [
    "/images/grapes.jpg",
    "/images/cherry.jpg",
    "/images/firewood.jpg"
  ],
  "attributes": {},
  "price": 3827.1,
  "likeANew": true, 
},

];