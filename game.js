const $ = (id) => document.getElementById(id);

const chapters = [
 {title:"Tin nhắn cuối cùng",check:"CHECK NGUỒN",place:"PHÒNG MINH · 21:16",weather:"MƯA NHẸ NGOÀI CỬA SỔ",desc:"Căn phòng vẫn còn nguyên. Điện thoại của An sáng lên trên bàn.",story:"Minh nhận được tin nhắn cầu cứu của An. Trước khi mất liên lạc, An đã gửi cho cậu một đường link và một lời nhắn chưa kịp nói hết.",thought:"“Mình cần biết lời mời này bắt đầu từ đâu.”",task:"Tìm những dấu vết đầu tiên trong điện thoại và máy tính.",scene:"bedroom",
  clues:[
   {name:"Đoạn chat với An",pos:[15,65],body:`<div class="chat"><p><small>AN · 20:41</small>Minh ơi, cậu có nghe về học bổng Khởi đầu mới không?</p><p class="me"><small>MINH · 20:42</small>Chưa. Cậu thấy ở đâu?</p><p><small>AN · 20:43</small>Một tài khoản gửi tin nhắn cho tớ. Họ nói tớ được đề cử.</p><p><small>AN · 20:47</small>Họ bảo phải xác nhận trong tối nay...</p></div>`,detail:"Tin nhắn cho thấy An không chủ động tìm học bổng. Một tài khoản lạ đã tiếp cận An trước."},
   {name:"Tờ thông báo học bổng",pos:[57,49],body:`<div class="evidence-paper">QUỸ HỌC BỔNG KHỞI ĐẦU MỚI<br>100% HỌC PHÍ · CHỈ CÒN 03 SUẤT<br>Hạn xác nhận: 23:59 hôm nay<br>Liên hệ: hocbong-phenikaa-career.example</div><p>Thông báo dùng tên trường nhưng không ghi đơn vị phụ trách, thể lệ hoặc đường dẫn thuộc tên miền chính thức.</p>`,detail:"Thông báo tạo cảm giác gấp gáp nhưng thiếu thông tin về đơn vị cấp học bổng."},
   {name:"Lịch sử trình duyệt",pos:[74,68],body:`<div class="evidence-paper">20:44 · hocbong-phenikaa-career.example/form<br>20:49 · drive-share.example/hoso-an<br>20:52 · payment-gateway.example/confirm</div><p>Ba trang được mở liên tiếp. Trang cuối chuyển An sang một cổng yêu cầu xác nhận phí.</p>`,detail:"Chuỗi truy cập cho thấy An được dẫn từ trang đăng ký sang trang thanh toán."}
  ],
  puzzle:{type:"timeline",title:"Ghép lại diễn biến",intro:"Không có camera ghi lại sự việc. Hãy sắp xếp các dấu vết theo thời gian để hiểu An đã bị dẫn dắt như thế nào.",items:["An nhận tin nhắn từ tài khoản lạ","An mở biểu mẫu đăng ký","An được yêu cầu xác nhận phí","An nhắn Minh cầu cứu"],answer:[0,1,2,3],success:"Trình tự đã rõ: lời mời xuất hiện trước, biểu mẫu dẫn đến yêu cầu phí, rồi An mới cầu cứu. Minh quyết định kiểm tra danh tính người gửi."}
 },
 {title:"Người đứng sau tài khoản",check:"CHECK TÀI KHOẢN",place:"THƯ VIỆN · 09:20 HÔM SAU",weather:"NẮNG SAU CƠN MƯA",desc:"Một góc thư viện yên tĩnh. Minh gặp Lan, người từng nhận được lời mời tương tự.",story:"Lan nói tài khoản kia từng tự giới thiệu là cộng tác viên tuyển sinh. Nhưng khi cô hỏi về đơn vị phụ trách, người đó né tránh. Minh mở lại hồ sơ tài khoản.",thought:"“Tên hiển thị có thể giống thật. Mình phải nhìn vào dấu vết phía sau nó.”",task:"Kiểm tra hồ sơ, lịch sử hoạt động và cách tài khoản liên hệ.",scene:"library",
  clues:[
   {name:"Trang cá nhân",pos:[18,66],body:`<div class="evidence-paper">Tên hiển thị: Phòng Học bổng Phenikaa<br>Ngày tạo: 12 ngày trước<br>Người theo dõi: 37<br>Ảnh đại diện: Logo trường (độ phân giải thấp)<br>Liên kết: hocbong-phenikaa-career.example</div>`,detail:"Tài khoản mới tạo, lượng theo dõi thấp và dùng liên kết ngoài tên miền chính thức."},
   {name:"Tin nhắn với Lan",pos:[50,53],body:`<div class="chat"><p><small>TÀI KHOẢN HỌC BỔNG</small>Em vui lòng giữ kín thông tin để tránh ảnh hưởng suất xét duyệt.</p><p class="me"><small>LAN</small>Anh/chị cho em xin email đơn vị phụ trách được không ạ?</p><p><small>TÀI KHOẢN HỌC BỔNG</small>Em cứ làm theo hướng dẫn, bên anh/chị sẽ gửi sau.</p></div>`,detail:"Tài khoản yêu cầu giữ kín và không cung cấp được thông tin xác minh cơ bản."},
   {name:"Danh bạ nhà trường",pos:[78,68],body:`<div class="evidence-paper">ĐẦU MỐI XÁC MINH<br>Phòng Công tác sinh viên<br>Website: phenikaa.com<br>Email: địa chỉ email theo tên miền trường<br>Thông báo học bổng: đăng tại kênh chính thức</div><p>Đây là đầu mối độc lập để xác minh, không cần tiếp tục trao đổi với tài khoản lạ.</p>`,detail:"Có thể xác minh thông tin qua đầu mối và kênh công bố chính thức."}
  ],
  puzzle:{type:"profile",title:"Hồ sơ nào không khớp?",intro:"Đối chiếu bốn chi tiết. Chọn dấu hiệu có giá trị xác minh mạnh nhất, không chỉ dựa vào cảm giác.",items:["Ảnh đại diện dùng màu xanh giống màu trường","Tài khoản mới tạo, không có lịch sử hoạt động đáng tin cậy","Bài đăng có nhiều biểu tượng cảm xúc","Tên hiển thị có chữ Phenikaa"],answer:1,success:"Dấu hiệu quan trọng nhất là lịch sử tài khoản. Tên và hình ảnh có thể sao chép; lịch sử hoạt động và khả năng xác minh mới giúp đánh giá độ tin cậy."}
 },
 {title:"Lời hứa quá đẹp",check:"CHECK NỘI DUNG",place:"PHÒNG MÁY · 14:05",weather:"TIẾNG QUẠT MÁY RÌ RÌ",desc:"Trên màn hình là bản chụp bài đăng được gửi cho hàng chục sinh viên.",story:"Minh tìm thấy bài đăng gốc trong một nhóm sinh viên. Bài viết hứa hẹn học bổng toàn phần, không cần phỏng vấn và yêu cầu đóng phí giữ chỗ. Một số bình luận đã bị xóa.",thought:"“Một lời hứa hấp dẫn chưa phải bằng chứng. Mình cần chỉ ra điều gì đang bị che giấu.”",task:"Đọc bài đăng và đánh dấu các chi tiết cần kiểm chứng.",scene:"computer",
  clues:[
   {name:"Bài đăng tuyển học bổng",pos:[25,57],body:`<div class="evidence-paper">🔥 HỌC BỔNG TOÀN PHẦN 100%<br>Không cần phỏng vấn – không cần chứng minh tài chính.<br>Chỉ còn 3 suất cuối cùng!<br>Chuyển 350.000đ để giữ suất trước 23:59.<br>Inbox riêng, không hỏi tại bình luận.</div>`,detail:"Bài đăng dùng lời hứa tuyệt đối, khan hiếm giả tạo và yêu cầu chuyển tiền."},
   {name:"Bình luận đã lưu",pos:[59,67],body:`<div class="chat"><p><small>SINH VIÊN A</small>Cho mình xin thể lệ và danh sách đơn vị tài trợ?</p><p><small>QUẢN TRỊ VIÊN</small>Thông tin nội bộ, chỉ gửi cho người đăng ký.</p><p><small>SINH VIÊN B</small>Mình chuyển rồi nhưng chưa nhận được xác nhận.</p></div>`,detail:"Người đăng né tránh câu hỏi công khai; có người phản ánh đã chuyển tiền nhưng chưa nhận xác nhận."},
   {name:"Trang thể lệ bị thiếu",pos:[79,39],body:`<div class="evidence-paper">KHÔNG TÌM THẤY:<br>• Quyết định thành lập chương trình<br>• Đơn vị tài trợ<br>• Tiêu chí xét tuyển<br>• Quy trình khiếu nại<br>• Thông tin liên hệ có thể xác minh</div>`,detail:"Một chương trình học bổng đáng tin cậy cần có thể lệ và đơn vị chịu trách nhiệm rõ ràng."}
  ],
  puzzle:{type:"mark",title:"Đánh dấu dấu hiệu bất thường",intro:"Chọn tất cả chi tiết cần kiểm chứng trong bài đăng. Đừng đánh dấu chỉ vì cách viết không hợp gu của bạn.",items:["Hứa học bổng toàn phần nhưng không nêu tiêu chí","Thông báo chỉ còn 3 suất và thúc ép trước nửa đêm","Yêu cầu chuyển tiền để giữ suất","Dùng biểu tượng cảm xúc ngọn lửa"],answer:[0,1,2],success:"Ba chi tiết đầu liên quan trực tiếp đến tính minh bạch, áp lực thời gian và yêu cầu tài chính. Biểu tượng cảm xúc tự nó không chứng minh bài đăng là giả."}
 },
 {title:"Những mảnh ghép",check:"CHECK BẰNG CHỨNG",place:"PHÒNG TỰ HỌC · 18:40",weather:"HÀNH LANG ĐÃ VẮNG",desc:"Minh đặt các bản chụp cạnh nhau. Những chi tiết rời rạc bắt đầu nối thành một đường dây.",story:"Tuấn, bạn cùng lớp của An, gửi Minh ảnh chụp giao dịch và email xác nhận. Hai người nhận ra cùng một tài khoản đã dùng nhiều tên khác nhau để tiếp cận sinh viên.",thought:"“Mình không thể kết luận chỉ từ một dấu hiệu. Các bằng chứng phải hỗ trợ lẫn nhau.”",task:"Kết nối hai bằng chứng có quan hệ trực tiếp với nhau.",scene:"study",
  clues:[
   {name:"Ảnh giao dịch",pos:[18,66],body:`<div class="evidence-paper">GIAO DỊCH THÀNH CÔNG<br>Số tiền: 350.000 VND<br>Nội dung: XAC NHAN HOC BONG<br>Người nhận: N. T. H.<br>Thời gian: 20:51 hôm qua</div><p>Ảnh chụp do An gửi trước khi mất liên lạc. Không có hóa đơn hay thông tin đơn vị thu.</p>`,detail:"An đã chuyển tiền vào tài khoản cá nhân, không phải tài khoản của một đơn vị cấp học bổng."},
   {name:"Email xác nhận",pos:[50,49],body:`<div class="evidence-paper">From: hotro.hocbong@free-mail.example<br>Subject: Xác nhận hồ sơ thành công<br><br>Vui lòng không liên hệ nhà trường trong thời gian xét duyệt. Mọi thắc mắc trả lời email này.</div>`,detail:"Email dùng dịch vụ miễn phí, yêu cầu không liên hệ nhà trường và không có thông tin pháp lý."},
   {name:"Ảnh chụp tài khoản khác",pos:[78,68],body:`<div class="evidence-paper">TÀI KHOẢN A: Học bổng Phenikaa<br>TÀI KHOẢN B: Quỹ Khởi đầu mới<br>TÀI KHOẢN C: Trung tâm hỗ trợ sinh viên<br><br>Cùng một số điện thoại liên hệ ở phần giới thiệu.</div>`,detail:"Nhiều tài khoản khác tên nhưng dùng chung một số điện thoại liên hệ."}
  ],
  puzzle:{type:"connect",title:"Nối những bằng chứng liên quan",intro:"Chọn hai vật chứng tạo thành mối liên hệ trực tiếp để xác định cách nhóm này vận hành.",items:["Ảnh giao dịch ↔ Email xác nhận","Ảnh giao dịch ↔ Ảnh tài khoản dùng chung số điện thoại","Email xác nhận ↔ Màu sắc ảnh đại diện"],answer:0,success:"Ảnh giao dịch và email xác nhận cùng ghi nhận quy trình thu phí. Kết hợp với các dấu vết tài khoản, có cơ sở nghi ngờ đây là hành vi mạo danh để chiếm đoạt tiền."}
 },
 {title:"Trước khi nhấn gửi",check:"CHECK HÀNH ĐỘNG",place:"SẢNH NHÀ A · 08:10",weather:"BUỔI SÁNG SAU MƯA",desc:"An đã liên lạc lại. Minh cần giúp bạn xử lý việc đã xảy ra và cảnh báo những người khác.",story:"An đang rất lo lắng vì đã gửi thông tin cá nhân và chuyển tiền. Minh không trách bạn. Điều cần làm lúc này là bảo vệ tài khoản, lưu lại bằng chứng và báo cho đúng nơi.",thought:"“Kiểm chứng không kết thúc ở việc phát hiện. Mình còn phải biết hành động an toàn.”",task:"Sắp xếp các bước xử lý theo thứ tự hợp lý.",scene:"hall",
  clues:[
   {name:"Tin nhắn của An",pos:[18,65],body:`<div class="chat"><p><small>AN · 07:54</small>Minh ơi, tớ ổn. Tớ sợ bị lộ căn cước với tài khoản ngân hàng.</p><p class="me"><small>MINH · 07:55</small>Đừng xóa tin nhắn. Mình sẽ cùng xử lý từng bước.</p></div>`,detail:"An đã liên lạc lại và xác nhận có cung cấp dữ liệu cá nhân."},
   {name:"Danh sách dữ liệu đã gửi",pos:[52,48],body:`<div class="evidence-paper">ĐÃ GỬI:<br>• Họ tên, ngày sinh<br>• Ảnh thẻ sinh viên<br>• Số điện thoại<br>• Ảnh chụp màn hình giao dịch<br>CHƯA GỬI: Mật khẩu, mã OTP</div>`,detail:"An chưa cung cấp mật khẩu và OTP. Cần tiếp tục bảo vệ các tài khoản liên quan."},
   {name:"Đầu mối hỗ trợ",pos:[79,67],body:`<div class="evidence-paper">NÊN LIÊN HỆ:<br>• Ngân hàng / ví điện tử để báo giao dịch đáng ngờ<br>• Nhà trường qua kênh chính thức<br>• Nền tảng mạng xã hội để báo cáo tài khoản<br>• Cơ quan chức năng khi có dấu hiệu lừa đảo</div>`,detail:"Các kênh hỗ trợ cần được truy cập độc lập qua website hoặc ứng dụng chính thức."}
  ],
  puzzle:{type:"order",title:"Chọn thứ tự xử lý an toàn",intro:"An vừa phát hiện mình bị lừa. Hãy sắp xếp hành động theo thứ tự ưu tiên để giảm rủi ro và giữ lại chứng cứ.",items:["Lưu tin nhắn, đường link, biên lai và ảnh chụp màn hình","Liên hệ ngân hàng để báo giao dịch đáng ngờ; bảo vệ tài khoản","Xác minh và báo cáo với nhà trường, nền tảng và cơ quan phù hợp","Cảnh báo bạn bè bằng thông tin đã kiểm chứng, không phát tán dữ liệu riêng tư"],answer:[0,1,2,3],success:"An đã có kế hoạch xử lý. Câu chuyện khép lại không phải bằng một cú phá án ngoạn mục, mà bằng việc biết dừng lại, xác minh và tìm đúng sự hỗ trợ."}
 }
];

let chapterIndex=0, foundByChapter=chapters.map(()=>[]), totalFound=0, audioOn=false, selected=[], puzzleState={};

// Lưu câu trả lời riêng cho từng chương
let puzzleSelections = chapters.map(() => []);
const storageKey="phenikaa-check-indie-v1";
function save() {
  const data = {
    chapterIndex,
    foundByChapter,
    totalFound
  };

  localStorage.setItem(storageKey, JSON.stringify(data));
  updateContinueButton();
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));

    if (!data || !Array.isArray(data.foundByChapter)) {
      return false;
    }

    chapterIndex = Math.max(0, Math.min(4, data.chapterIndex || 0));

    foundByChapter = chapters.map((chapter, index) => {
      const saved = data.foundByChapter[index];

      if (!Array.isArray(saved)) return [];

      return saved.filter(
        item => Number.isInteger(item) && item >= 0 && item < 3
      );
    });

    totalFound = foundByChapter.reduce(
      (sum, items) => sum + items.length, 0
    );

    return true;

  } catch (error) {
    console.error("Không thể tải tiến trình:", error);
    return false;
  }
}

function updateContinueButton() {
  const button = $("continue-game");
  if (!button) return;

  const saved = localStorage.getItem(storageKey);

  if (saved) {
    button.classList.remove("hidden");
  } else {
    button.classList.add("hidden");
  }
}
function showToast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
function openModal(kicker,title,body,actions=[]){$("modal-kicker").textContent=kicker;$("modal-title").textContent=title;$("modal-body").innerHTML=body;$("modal-actions").innerHTML="";actions.forEach(a=>{const b=document.createElement("button");b.textContent=a.label;if(a.primary)b.className="primary";b.onclick=a.onClick;$("modal-actions").appendChild(b);});$("modal-backdrop").classList.remove("hidden");}
function closeModal(){$("modal-backdrop").classList.add("hidden");}
$("modal-close").onclick=closeModal;$("modal-backdrop").addEventListener("click",e=>{if(e.target===$("modal-backdrop"))closeModal();});


function render() {
  const c = chapters[chapterIndex];
  const found = foundByChapter[chapterIndex];

  $("chapter-kicker").textContent = `CHƯƠNG 0${chapterIndex + 1} / 05`;
  $("progress-line").style.width = `${(chapterIndex + 1) * 20}%`;
  $("chapter-tag").textContent = `FIVE CHECK / 0${chapterIndex + 1}`;
  $("chapter-title").textContent = c.title;
  $("chapter-subtitle").textContent = c.check;
  $("scene-place").textContent = c.place;
  $("scene-weather").textContent = c.weather;
  $("scene-description").textContent = c.desc;
  $("narrative").textContent = c.story;
  $("thought").textContent = `“${c.thought.replace(/[“”]/g, "")}”`;

  $("task-text").innerHTML = found.length === 3
    ? `Đã tìm đủ dấu vết. Hãy tổng hợp chúng để tiếp tục điều tra.
       <br><button type="button" id="reopen-puzzle" class="primary">
       MỞ LẠI CÂU ĐỐ / KIỂM TRA MANH MỐI
       </button>`
    : c.task;

  if (found.length === 3) {
    $("reopen-puzzle").onclick = startPuzzle;
  }

  $("found-label").textContent = `${found.length} / 3 DẤU VẾT`;
  $("evidence-count").textContent = totalFound;

  $("chapter-clues").innerHTML = Array.from(
    { length: 3 },
    (_, i) => `<i class="clue-mark ${found.includes(i) ? "done" : ""}"></i>`
  ).join("");

  const scene = $("scene");
  scene.className = `scene scene-${c.scene}`;
  $("hotspots").innerHTML = "";

  c.clues.forEach((clue, i) => {
    const b = document.createElement("button");
    b.className = "hotspot" + (found.includes(i) ? " found" : "");
    b.style.left = clue.pos[0] + "%";
    b.style.top = clue.pos[1] + "%";
    b.textContent = found.includes(i) ? "✓ " + clue.name : clue.name;
    b.onclick = () => inspect(i);
    $("hotspots").appendChild(b);
  });
}

function inspect(i){
 const c=chapters[chapterIndex], clue=c.clues[i], found=foundByChapter[chapterIndex];
 if(found.includes(i)){openModal("ĐÃ GHI VÀO SỔ",clue.name,clue.body,[{label:"ĐÓNG",primary:true,onClick:closeModal}]);return;}
 openModal("KHÁM PHÁ ĐỒ VẬT",clue.name,clue.body,[{label:"GHI LẠI LÀM VẬT CHỨNG",primary:true,onClick:()=>{found.push(i);totalFound++;save();closeModal();render();showToast("Đã thêm vật chứng vào sổ tay.");if(found.length===3)setTimeout(unlockPuzzle,450);}},{label:"ĐỂ SAU",onClick:closeModal}]);
}
function unlockPuzzle(){if(foundByChapter[chapterIndex].length===3)startPuzzle();}

function startPuzzle() {
 const p = chapters[chapterIndex].puzzle;

// Khôi phục đáp án đã chọn trước đó
selected = [...puzzleSelections[chapterIndex]];
puzzleState = {};

  let body = `<p>${p.intro}</p>`;

  if (p.type === "timeline" || p.type === "order") {
    body += `
      <p class="tiny-label">CHỌN THEO THỨ TỰ TỪ TRƯỚC ĐẾN SAU</p>
      <div class="choice-list" id="puzzle-list">
        ${p.items.map((x, i) =>
          `<button class="puzzle-option" data-index="${i}">${i + 1}. ${x}</button>`
        ).join("")}
      </div>
      <p class="puzzle-status" id="puzzle-status">Đã chọn: 0 / ${p.items.length}</p>`;
  } else if (p.type === "profile" || p.type === "connect") {
    body += `
      <div class="choice-list" id="puzzle-list">
        ${p.items.map((x, i) =>
          `<button type="button" class="puzzle-option" data-index="${i}">${x}</button>`
        ).join("")}
      </div>
      <p class="puzzle-status" id="puzzle-status">Chọn một phương án.</p>`;
  } else if (p.type === "mark") {
    body += `
      <div class="choice-list" id="puzzle-list">
        ${p.items.map((x, i) =>
          `<button type="button" class="puzzle-option" data-index="${i}">□ &nbsp;${x}</button>`
        ).join("")}
      </div>
      <p class="puzzle-status" id="puzzle-status">Đã đánh dấu: 0</p>`;
  }

  openModal(
    `THỬ THÁCH · ${chapters[chapterIndex].check}`,
    p.title,
    body,
    [
      {
        label: "KIỂM TRA SUY LUẬN",
        primary: true,
        onClick: checkPuzzle
      },
      {
        label: "ĐÓNG",
        onClick: closeModal
      }
    ]
  );

  document.querySelectorAll("#puzzle-list button").forEach(btn => {
  const index = Number(btn.dataset.index);

  btn.type = "button";

  // Hiển thị lại các phương án đã chọn
  if (selected.includes(index)) {
    btn.classList.add("selected");

    if (p.type === "mark") {
      btn.textContent = "☑  " + p.items[index];
    }
  }

  btn.addEventListener("click", () => {
    choosePuzzle(index);
  });
});

// Cập nhật trạng thái lựa chọn khi mở lại câu đố
const status = $("puzzle-status");

if (p.type === "timeline" || p.type === "order") {
  status.textContent = `Đã chọn: ${selected.length} / ${p.items.length}`;
} else if (p.type === "mark") {
  status.textContent = `Đã đánh dấu: ${selected.length}`;
} else {
  status.textContent = selected.length > 0
    ? "Đã chọn một phương án."
    : "Chọn một phương án.";
}
}


function choosePuzzle(i) {
  const p = chapters[chapterIndex].puzzle;
  const status = $("puzzle-status");

  if (p.type === "timeline" || p.type === "order") {
    if (selected.includes(i)) return;

    selected.push(i);

    document.querySelector(`[data-index="${i}"]`)
      .classList.add("selected");

    status.textContent =
      `Thứ tự bạn chọn: ${selected.length} / ${p.items.length}`;

  } else if (p.type === "mark") {
    selected = selected.includes(i)
      ? selected.filter(x => x !== i)
      : [...selected, i];

    const b = document.querySelector(`[data-index="${i}"]`);

    b.classList.toggle("selected", selected.includes(i));
    b.textContent =
      (selected.includes(i) ? "☑" : "□") + "  " + p.items[i];

    status.textContent = `Đã đánh dấu: ${selected.length}`;

  } else {
    selected = [i];

    document.querySelectorAll("#puzzle-list button")
      .forEach(b => b.classList.remove("selected"));

    document.querySelector(`[data-index="${i}"]`)
      .classList.add("selected");

    status.textContent = "Đã chọn một phương án.";
  }

  // Lưu câu trả lời của chương hiện tại
  puzzleSelections[chapterIndex] = [...selected];
}



function checkPuzzle() {
  const p = chapters[chapterIndex].puzzle;
  const status = $("puzzle-status");

  if (!status) {
    console.error("Không tìm thấy puzzle-status");
    return;
  }

  if (selected.length === 0) {
    status.textContent = "Bạn chưa chọn đáp án. Hãy chọn ít nhất một phương án.";
    return;
  }

  let ok = false;

  // Dạng chọn một đáp án: profile, connect
  if (p.type === "profile" || p.type === "connect") {
    ok = selected.length === 1 && selected[0] === p.answer;
  }

  // Dạng sắp xếp thứ tự
  else if (p.type === "timeline" || p.type === "order") {
    ok = JSON.stringify(selected) === JSON.stringify(p.answer);
  }

  // Dạng chọn nhiều đáp án
  else if (p.type === "mark") {
    const userAnswers = [...selected].sort((a, b) => a - b);
    const correctAnswers = [...p.answer].sort((a, b) => a - b);

    ok = JSON.stringify(userAnswers) === JSON.stringify(correctAnswers);
  }

  if (!ok) {
    status.textContent = "Đáp án chưa chính xác. Hãy xem lại các vật chứng rồi thử lại.";
    showToast("Suy luận chưa chính xác. Bạn có thể thử lại.");
    return;
  }

  const next = chapterIndex + 1;

  openModal(
    "KẾT LUẬN TẠM THỜI",
    "Một mắt xích đã sáng tỏ",
    `<p>${p.success}</p>
     <div class="evidence-paper">
       FIVE CHECK · ${chapters[chapterIndex].check}<br>
       HỒ SƠ ĐÃ CẬP NHẬT
     </div>`,
    [{
      label: next < 5
        ? "ĐẾN ĐỊA ĐIỂM TIẾP THEO →"
        : "KHÉP LẠI HỒ SƠ →",
      primary: true,
      onClick: () => {
        closeModal();

        if (next < 5) {
          chapterIndex = next;

// Bắt đầu câu đố mới của chương tiếp theo
selected = [];
puzzleSelections[next] = [];

save();
render();

showToast("Đã mở khóa chương mới.");
        } else {
          finishGame();
        }
      }
    }]
  );
}


function showJournal(){const body=`<div class="evidence-list">${chapters.map((c,i)=>`<div class="evidence-row"><b>0${i+1} · ${c.check}</b>${c.title} — ${i<chapterIndex?"Đã hoàn thành":i===chapterIndex?"Đang điều tra":"Chưa mở khóa"}</div>`).join("")}</div>`;openModal("SỔ TAY CỦA MINH","Những gì đã biết",body,[{label:"ĐÓNG SỔ",primary:true,onClick:closeModal}]);}
function showEvidence(){let rows=[];chapters.forEach((c,ci)=>c.clues.forEach((cl,i)=>{if(foundByChapter[ci].includes(i))rows.push(`<div class="evidence-row"><b>${c.check} · ${cl.name}</b>${cl.detail}</div>`);}));openModal("TÚI VẬT CHỨNG",`Đã thu thập ${totalFound} dấu vết`,rows.length?`<div class="evidence-list">${rows.join("")}</div>`:"<p>Chưa có vật chứng. Hãy khám phá căn phòng để tìm dấu vết.</p>",[{label:"ĐÓNG",primary:true,onClick:closeModal}]);}
function showMap(){openModal("LỘ TRÌNH ĐIỀU TRA","Năm bước FIVE CHECK",`<div class="chapter-list">${chapters.map((c,i)=>`<div class="chapter-row"><b>0${i+1}</b><span><strong>${c.check}</strong><br>${c.title}</span></div>`).join("")}</div>`,[{label:"QUAY LẠI",primary:true,onClick:closeModal}]);}
function finishGame(){
 $("game-screen").classList.add("hidden");$("ending-screen").classList.remove("hidden");
 $("ending-copy").textContent="An đã liên hệ ngân hàng và nhà trường để được hỗ trợ. Các bằng chứng được lưu lại và gửi qua những kênh phù hợp. Minh không tự ý công khai thông tin cá nhân của An hay kết luận vượt quá những gì chứng cứ cho thấy. Vụ việc khép lại, nhưng bài học vẫn còn: trước khi tin, hãy dừng lại và kiểm chứng.";
 $("ending-summary").innerHTML=`<div><b>${totalFound}/15</b>DẤU VẾT</div><div><b>05</b>FIVE CHECK</div><div><b>01</b>HỒ SƠ</div>`;
 localStorage.removeItem(storageKey);
}

// =================================
// ĐIỀU HƯỚNG CÁC MÀN HÌNH
// =================================

$("begin").onclick = () => {
  $("start-screen").classList.add("hidden");
  $("briefing-screen").classList.remove("hidden");
};

$("back-to-cover").onclick = () => {
  $("briefing-screen").classList.add("hidden");
  $("start-screen").classList.remove("hidden");
};

$("enter-game").onclick = () => {
  // Bắt đầu hồ sơ mới
  chapterIndex = 0;
  foundByChapter = chapters.map(() => []);
  totalFound = 0;

  $("briefing-screen").classList.add("hidden");
  $("game-screen").classList.remove("hidden");

  render();
};

$("continue-game").onclick = () => {
  if (!load()) {
    showToast("Không tìm thấy hồ sơ đã lưu.");
    updateContinueButton();
    return;
  }

  $("start-screen").classList.add("hidden");
  $("game-screen").classList.remove("hidden");

  render();
};

// Cập nhật nút tiếp tục khi mở game
updateContinueButton();

$("journal-open").onclick=showJournal;$("evidence-open").onclick=showEvidence;$("case-map").onclick=showMap;
$("sound-toggle").onclick=()=>{audioOn=!audioOn;$("sound-toggle").textContent=audioOn?"♫ ON":"♫";showToast(audioOn?"Âm thanh giao diện đã bật":"Âm thanh giao diện đã tắt");};
$("play-again").onclick=()=>{chapterIndex=0;foundByChapter=chapters.map(()=>[]);totalFound=0;localStorage.removeItem(storageKey);$("ending-screen").classList.add("hidden");$("start-screen").classList.remove("hidden");};

// =================================
// HỆ THỐNG TẠM DỪNG VÀ THOÁT GAME
// =================================

function openPause() {
  closeModal();

  $("pause-modal").classList.remove("hidden");
}

function closePause() {
  $("pause-modal").classList.add("hidden");
}

function returnToCover() {
  closePause();

  $("stop-confirm-modal").classList.add("hidden");
  $("game-screen").classList.add("hidden");
  $("start-screen").classList.remove("hidden");

  updateContinueButton();
}

// Mở bảng tạm dừng
$("pause-btn").onclick = openPause;

// Tiếp tục điều tra
$("resume-game").onclick = () => {
  closePause();
};

// Lưu và quay về
$("save-and-exit").onclick = () => {
  save();
  returnToCover();

  showToast("Đã lưu hồ sơ điều tra.");
};

// Chọn dừng hẳn
$("stop-game").onclick = () => {
  closePause();

  $("stop-confirm-modal").classList.remove("hidden");
};

// Xác nhận dừng
$("confirm-stop").onclick = () => {
  save();
  returnToCover();

  showToast("Đã kết thúc phiên điều tra.");
};

// Hủy dừng
$("cancel-stop").onclick = () => {
  $("stop-confirm-modal").classList.add("hidden");
  $("pause-modal").classList.remove("hidden");
};
