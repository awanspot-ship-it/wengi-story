import React from "react";
import { KidungComposition } from "./episodes/horor/kidung/Bagian1";
import { KidungComposition2 } from "./episodes/horor/kidung/Bagian2";
import { KidungComposition3 } from "./episodes/horor/kidung/Bagian3";
import { KidungComposition45 } from "./episodes/horor/kidung/Bagian45";
import { FilmKidungComposition } from "./episodes/horor/kidung/Film";
import { ShortYTKidungComposition } from "./episodes/horor/kidung/ShortYT";
import { FilmSindenComposition } from "./episodes/horor/sinden/Film";
import { NyiKenangaLembarComposition } from "./episodes/horor/sinden/NyiKenangaLembar";
import { ThumbSindenComposition } from "./episodes/horor/sinden/Thumb";
import { KangDarmanLembarComposition } from "./episodes/horor/kang/KangDarmanLembar";
import { FilmKangComposition } from "./episodes/horor/kang/Film";
import { LogoNiskalaComposition, LogoWengiComposition } from "./episodes/horor/branding";
import { FlannanPoseComposition } from "./episodes/horor/flannan/LembarPose";
import { FlannanUji5Composition } from "./episodes/horor/flannan/Uji5";
import { FlannanDroneComposition } from "./episodes/horor/flannan/Drone";
import { FlannanFilmComposition } from "./episodes/horor/flannan/film/Film";
import { FlannanThumbnailComposition } from "./episodes/horor/flannan/film/Thumbnail";
import { KebunCemaraAdegan1UjiComposition } from "./episodes/horor/kebuncemara/Adegan1Uji";
import { KebunCemaraUji5Composition } from "./episodes/horor/kebuncemara/Uji5";
import { KebunCemaraLembarTokohComposition } from "./episodes/horor/kebuncemara/LembarTokoh";
import { KebunCemaraUjiWarnaComposition } from "./episodes/horor/kebuncemara/UjiWarna";
import { KebunCemaraFilmComposition } from "./episodes/horor/kebuncemara/film/Film";
import { KebunCemaraThumbnailComposition } from "./episodes/horor/kebuncemara/film/Thumbnail";
import { PanggilanKetigaShortCompositions } from "./episodes/horor/panggilan-ketiga/film/Short";
import { PenglarisShortCompositions } from "./episodes/horor/penglaris/film/Short";
import { PenglarisThumbnailComposition } from "./episodes/horor/penglaris/film/Thumbnail";
import { PanggilanKetigaThumbnailComposition } from "./episodes/horor/panggilan-ketiga/film/Thumbnail";
import { PanggilanKetigaHantuComposition } from "./episodes/horor/panggilan-ketiga/HantuLembar";
import { PanggilanKetigaTokohComposition } from "./episodes/horor/panggilan-ketiga/TokohLembar";
import { PanggilanKetigaAdegan8UjiComposition } from "./episodes/horor/panggilan-ketiga/Adegan8Uji";
import { PanggilanKetigaFilmComposition } from "./episodes/horor/panggilan-ketiga/film/Film";
import { PenglarisFilmCompositions } from "./episodes/horor/penglaris/film/Film";
import { RootUji } from "./episodes/horor/uji-kidung-penglaris/Uji";
import { RootUjiArisan } from "./episodes/horor/arisan/Uji";
import { PenglarisTokohCompositions } from "./episodes/horor/penglaris/TokohLembar";
import { HitunganFilmComposition } from "./episodes/horor/hitungan/Film";
import { HitunganLembarTokohComposition } from "./episodes/horor/hitungan/LembarTokoh";
import { LogoWengiProfilComposition, LogoWengiStoryComposition } from "./episodes/horor/logo-wengi-story";

// Pintu masuk WENGI STORY. Film baru: tambahkan komposisinya di sini.
export const Root: React.FC = () => (
  <>
    <KidungComposition />
    <KidungComposition2 />
    <KidungComposition3 />
    <KidungComposition45 />
    <FilmKidungComposition />
    <ShortYTKidungComposition />
    <FilmSindenComposition />
    <NyiKenangaLembarComposition />
    <ThumbSindenComposition />
    <KangDarmanLembarComposition />
    <FilmKangComposition />
    <LogoWengiComposition />
    <LogoNiskalaComposition />
    <FlannanPoseComposition />
    <FlannanUji5Composition />
    <FlannanDroneComposition />
    <FlannanFilmComposition />
    <FlannanThumbnailComposition />
    <KebunCemaraAdegan1UjiComposition />
    <KebunCemaraUji5Composition />
    <KebunCemaraLembarTokohComposition />
    <KebunCemaraUjiWarnaComposition />
    <KebunCemaraFilmComposition />
    <KebunCemaraThumbnailComposition />
    <PanggilanKetigaThumbnailComposition />
    <PenglarisThumbnailComposition />
    <PenglarisShortCompositions />
    <PanggilanKetigaShortCompositions />
    <PanggilanKetigaHantuComposition />
    <PanggilanKetigaTokohComposition />
    <PanggilanKetigaAdegan8UjiComposition />
    <PanggilanKetigaFilmComposition />
    <PenglarisTokohCompositions />
    <PenglarisFilmCompositions />
    <RootUji />
    <RootUjiArisan />
    <HitunganFilmComposition />
    <HitunganLembarTokohComposition />
    <LogoWengiStoryComposition />
    <LogoWengiProfilComposition />
  </>
);
