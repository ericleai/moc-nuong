import { images } from "@/lib/images";
import type { Dish } from "@/components/menu/DishCarousel";

// ===== BÒ THƯỢNG HẠNG =====
export const beefDishes: Dish[] = [
  {
    name: "Sườn Bò Mỹ Than Hoa",
    price: "480k",
    description: "Dẻ sườn dày thịt, tẩm sốt Mộc độc quyền, nướng chậm giữ trọn vị ngọt.",
    image: images.beefRibs,
    tag: "Best seller",
  },
  {
    name: "Wagyu Cháy Cạnh",
    price: "890k",
    description: "Thăn ngoại Wagyu vân mỡ cẩm thạch, cháy cạnh hoàn hảo trên than hồng.",
    image: images.beefWagyuChar,
    tag: "Premium",
  },
  {
    name: "Dẻ Sườn Mộc",
    price: "285k",
    description: "Phần dẻ sườn mềm mọng, ướp đậm đà, nướng tới độ chín vàng đều.",
    image: images.beefDeSuon,
  },
  {
    name: "Ba Chỉ Bò Mỹ",
    price: "245k",
    description: "Vân mỡ đan đều, thịt mềm tan, cháy cạnh thơm nồng nàn vị khói.",
    image: images.beefBellyPlain,
  },
  {
    name: "Lõi Vai Bò Úc",
    price: "320k",
    description: "Thớ thịt chắc ngọt, ăn kèm sốt chấm thảo mộc đặc trưng nhà Mộc.",
    image: images.beefOysterBlade,
  },
  {
    name: "Bò Tảng Tiêu Đen",
    price: "365k",
    description: "Bò tảng nướng nguyên khối, áo tiêu đen cay nồng, ngọt mọng bên trong.",
    image: images.beefCubesPepper,
  },
  {
    name: "Diềm Thăn Bò",
    price: "295k",
    description: "Phần diềm thăn giòn sần đặc trưng, nướng nhanh lửa lớn giữ độ ngọt.",
    image: images.beefSkirtSteak,
  },
  {
    name: "Mông Bò Muối Tiêu",
    price: "335k",
    description: "Picanha lớp mỡ viền thơm béo, ướp muối tiêu, nướng vàng rụm cạnh.",
    image: images.beefPicanha,
  },
  {
    name: "Gầu Bò Sa Tế",
    price: "225k",
    description: "Gầu bò mềm béo ướp sa tế cay, nướng xèo trên than cho dậy mùi.",
    image: images.beefBelly,
  },
  {
    name: "Bò Cuộn Kim Châm",
    price: "185k",
    description: "Lát bò mỏng cuộn nấm kim châm, nướng vừa chín tới, ngọt thanh.",
    image: images.beefCuonKimCham,
  },
  {
    name: "Bò Lá Lốt",
    price: "165k",
    description: "Bò bằm thơm cuốn lá lốt, nướng than dậy mùi, ăn kèm bún mắm nêm.",
    image: images.beefLaLot,
  },
  {
    name: "Lưỡi Bò Muối Tiêu",
    price: "195k",
    description: "Lưỡi bò thái lát, ướp muối tiêu chanh, nướng giòn cạnh sần sật.",
    image: images.beefTongue,
  },
  {
    name: "Thăn Ngoại Nướng Mộc",
    price: "320k",
    description: "Thăn ngoại bò Úc mềm ngọt, ướp công thức Mộc, nướng chín hồng đào.",
    image: images.beefShoulder,
  },
];

// ===== HEO & GÀ =====
export const heoGaDishes: Dish[] = [
  {
    name: "Sườn Heo Mật Ong",
    price: "295k",
    description: "Nướng tảng đậm đà, vị ngọt mật ong hoa rừng quyện khói Binchotan.",
    image: images.porkRibsHoney,
    tag: "Best seller",
  },
  {
    name: "Ba Chỉ Cháy Cạnh",
    price: "185k",
    description: "Giòn rụm bên ngoài, mềm béo bên trong, ướp muối ớt cay kích thích.",
    image: images.porkBellyCrispy,
  },
  {
    name: "Má Heo Nướng Chao",
    price: "195k",
    description: "Vị chao truyền thống, thớ má heo giòn sần sật đặc trưng nhà Mộc.",
    image: images.porkCheek,
  },
  {
    name: "Gà Nướng Muối Ớt",
    price: "350k",
    description: "Gà ta thả vườn, da giòn sém cạnh, thịt ngọt lịm thơm vị ớt hiểm.",
    image: images.chickenSaltChili,
  },
  {
    name: "Gà Nướng Mắm Nhĩ",
    price: "360k",
    description: "Đậm đà hương nước mắm truyền thống, lớp da óng ánh hấp dẫn.",
    image: images.chickenFishSauce,
  },
  {
    name: "Đại Tiệc Heo & Gà",
    price: "1.250k",
    description: "Set sườn heo mật ong, ba chỉ cháy cạnh và gà nướng cho nhóm 4-6 người.",
    image: images.heoGaParty,
    tag: "Cho nhóm",
  },
  {
    name: "Khay Heo Tẩm Ướp",
    price: "265k",
    description: "Khay sườn, ba chỉ, má heo tẩm ướp sẵn, tự nướng tại bàn nóng hổi.",
    image: images.heoGaMarinatedTrays,
  },
  {
    name: "Heo Nướng Than Cận Cảnh",
    price: "215k",
    description: "Thịt heo nướng trực tiếp trên than, lớp cháy cạnh thơm nức vị khói.",
    image: images.heoGaCharcoalClose,
  },
];

// ===== HẢI SẢN BIỂN KHƠI =====
export const seafoodDishes: Dish[] = [
  {
    name: "Mâm Hải Sản Mộc Biệt Đãi",
    price: "950k",
    description: "Bạch tuộc nướng, mực sa tế và hàu phô mai trên mâm gỗ cho nhóm.",
    image: images.seafoodPlatter,
    tag: "Đặc sản",
  },
  {
    name: "Tôm Sú Sốt Me",
    price: "249k",
    description: "Tôm sú áp chảo sốt me chua ngọt, áo tỏi ớt, ăn kèm muối ớt xanh.",
    image: images.shrimpTamarind,
  },
  {
    name: "Ốc Hương Muối Thảo Mộc",
    price: "269k",
    description: "Ốc hương rang muối thảo mộc, sả ớt rau răm, thơm giòn đúng vị.",
    image: images.seafoodSnails,
  },
  {
    name: "Bạch Tuộc Nướng Cay",
    price: "185k",
    description: "Bạch tuộc tẩm sa tế nướng xém cạnh, giòn sần sật, cay nồng kích thích.",
    image: images.octopus,
  },
  {
    name: "Hàu Phô Mai",
    price: "45k/con",
    description: "Hàu sữa tươi rói, phủ phô mai Mozzarella Pháp béo ngậy tan chảy.",
    image: images.oyster,
  },
  {
    name: "Mực Hấp Sốt Thái",
    price: "285k",
    description: "Mực tươi hấp gừng sả, rưới sốt Thái chanh ớt, giữ vị ngọt giòn.",
    image: images.squidThaiSteam,
  },
  {
    name: "Cá Dưa Chua Tứ Xuyên",
    price: "469k",
    description: "Cá nguyên con nấu dưa chua, cà chua, thì là, nước dùng chua cay nóng.",
    image: images.fishPickledMustard,
  },
  {
    name: "Lẩu Cua Nghêu Hải Sản",
    price: "599k",
    description: "Cua, nghêu, tôm và rau xanh trong nước dùng chua cay đậm vị biển.",
    image: images.crabClamHotpot,
    tag: "Cho nhóm",
  },
];

// ===== RAU & LẨU =====
export const hotpotDishes: Dish[] = [
  {
    name: "Lẩu Bò Tươi Tự Do",
    price: "589k",
    description: "Bắp bò, bò viên, nấm và rau xanh nhúng nước dùng xương thảo mộc.",
    image: images.hotpotBeef,
    tag: "Best seller",
  },
  {
    name: "Lẩu Gà Đen Nấm Rừng",
    price: "499k",
    description: "Gà đen, nấm rừng cùng vị thuốc Bắc nhẹ, nước dùng ngọt thanh.",
    image: images.hotpotChicken,
  },
  {
    name: "Lẩu Thái Hải Sản",
    price: "599k",
    description: "Vị chua cay đặc trưng, tôm mực cua nghêu tươi và rau ăn lẩu.",
    image: images.hotpotThai,
  },
  {
    name: "Lẩu Riêu Cua Bắp Bò",
    price: "589k",
    description: "Riêu cua đồng béo thơm, bắp bò, đậu hũ, cà chua và rau sống.",
    image: images.hotpotCrab,
  },
  {
    name: "Lẩu Ếch Măng Cay",
    price: "489k",
    description: "Ếch chắc thịt nấu măng cay, lá lốt, rau muống và nấm tươi.",
    image: images.hotpotFrog,
  },
  {
    name: "Lẩu Cá Thác Lác",
    price: "459k",
    description: "Chả cá thác lác dai ngọt, khổ qua, thì là và nước dùng trong veo.",
    image: images.hotpotFishCake,
  },
  {
    name: "Lẩu Nấm Thảo Mộc",
    price: "320k",
    description: "Nước dùng hầm xương thanh ngọt cùng sáu loại nấm tươi thiên nhiên.",
    image: images.hotpotMushroom,
  },
];

export const vegDishes: Dish[] = [
  {
    name: "Rau Muống Xào Tỏi",
    price: "49k",
    description: "Rau muống xanh giòn, xào lửa lớn với tỏi phi và vài lát ớt thơm.",
    image: images.vegStirFriedGreens,
  },
  {
    name: "Củ Quả Luộc Kho Quẹt",
    price: "99k",
    description: "Đậu bắp, cà rốt, bắp cải theo mùa chấm kho quẹt cay mặn đậm đà.",
    image: images.vegBoiledKhoQuet,
  },
  {
    name: "Măng Trúc Xào Ba Chỉ",
    price: "159k",
    description: "Măng trúc giòn xào ba chỉ cháy cạnh, hành lá, tiêu đen và ớt tươi.",
    image: images.vegBambooPork,
  },
  {
    name: "Đậu Bắp Xào Trứng Non",
    price: "165k",
    description: "Đậu bắp xanh xào trứng non sốt XO, vị béo nhẹ và giòn ngọt dễ ăn.",
    image: images.vegOkra,
  },
  {
    name: "Bắp Mỹ Mỡ Hành",
    price: "45k",
    description: "Bắp Mỹ nướng than phủ mỡ hành, ngọt bùi, thơm nức cạnh cháy.",
    image: images.vegCorn,
  },
  {
    name: "Nấm Kim Châm Nướng",
    price: "65k",
    description: "Nấm kim châm bọc giấy bạc nướng than, giữ trọn vị ngọt tự nhiên.",
    image: images.vegMushroom,
  },
  {
    name: "Khoai Lang Mật Nướng",
    price: "40k",
    description: "Khoai lang mật nướng than mềm dẻo, ngọt lịm, nóng hổi thơm lừng.",
    image: images.vegSweetPotato,
  },
  {
    name: "Nấm & Rau Nhúng Lẩu",
    price: "95k",
    description: "Nấm kim châm, nấm rừng, cải thảo, rau thơm và đậu hũ cho mọi nồi lẩu.",
    image: images.marketFresh,
  },
];
