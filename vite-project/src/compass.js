import { map } from "framer-motion/client";

 function geoFind() {
    const status=document.querySelector(".status")
    const mapLink = document.querySelector(".map");

    mapLink.href=""
    mapLink.textContent=""
    function success(postion) {
        const latitude=postion.coords.latitude
        const longitude=postion.coords.longitude

        status.textContent=""
        mapLink.href = `https://www.openstreetmap.org/#map=18/${latitude}/${longitude}`;
        mapLink.textContent=`Latitude: ${latitude}, Longitude:${longitude}`
    }

    function error() {
      status.textContent = "Unable to retrieve your location";
    }

     if (!navigator.geolocation) {
    status.textContent = "Geolocation is not supported by your browser";
  } else {
    status.textContent = "Locating…";
    navigator.geolocation.getCurrentPosition(success, error);
  }
}

 
document.querySelector("#find-me").addEventListener("click", geoFindMe);