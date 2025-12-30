class Tivi{
    constructor(){
        this.channel = 1;
        this.volume = 10;
        this.isOn = false;
    }
    turnOn(){
        this.isOn = true;
        console.log("Tivi da duoc bat")
    }
    turnOff(){
        this.isOff = false;
        console.log("Tivi da duoc tat")
    }
    setChannel(newChannel){
        if(this.isOn){
            if(newChannel >=1 && newChannel <= 100){
                console.log(`dang chuyen kenh : ${this.channel}`)
            }else{
                console.log(`khong hop le`)
            }
        }else{
            console.log("Tivi dang tat roi khong chuyen kenh duoc")
        }
    }
    setVolume(newVolume){
        if(this.isOn){
            this.volume = Math.max(0,Math.min(100,newVolume));
            console.log(`Am luong hien tai : ${this.volume}`);
        }
    }
    showStatus(){
        console.log(`${this.isOn ?"DAng bat":"DAng tat"}`)
    }
}
// Lớp TiVi
class TiVi {
    constructor() {
        this.channel = 1;
        this.volume = 10;
        this.isOn = false;
    }

    turnOn() {
        this.isOn = true;
        console.log("TiVi đã BẬT.");
    }

    turnOff() {
        this.isOn = false;
        console.log("TiVi đã TẮT.");
    }

    setChannel(newChannel) {
        if (this.isOn) {
            if (newChannel >= 1 && newChannel <= 100) {
                this.channel = newChannel;
                console.log(`Đã chuyển sang kênh: ${this.channel}`);
            } else {
                console.log("Kênh không hợp lệ (1-100).");
            }
        } else {
            console.log("TiVi đang tắt, không thể chuyển kênh!");
        }
    }

    setVolume(newVolume) {
        if (this.isOn) {
            this.volume = Math.max(0, Math.min(100, newVolume));
            console.log(`Âm lượng hiện tại: ${this.volume}`);
        }
    }

    showStatus() {
        console.log(`--- Trạng thái: ${this.isOn ? "ĐANG BẬT" : "ĐANG TẮT"} | Kênh: ${this.channel} | Âm lượng: ${this.volume} ---`);
    }
}

// Lớp Remote
class Remote {
    constructor(tivi) {
        this.tivi = tivi; // Gán đối tượng tivi cần điều khiển
    }

    power() {
        if (this.tivi.isOn) {
            this.tivi.turnOff();
        } else {
            this.tivi.turnOn();
        }
    }

    changeChannel(number) {
        this.tivi.setChannel(number);
    }

    volumeUp() {
        this.tivi.setVolume(this.tivi.volume + 1);
    }

    volumeDown() {
        this.tivi.setVolume(this.tivi.volume - 1);
    }
}
let sony = new TiVi();
let remote = new Remote(sony);
remote.power();
remote.changeChannel(7);
remote.volumeUp();
remote.volumeUp();
remote.volumeDown();
remote.volumeDown();

