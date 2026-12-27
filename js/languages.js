/* Languages. Every page is written in English; this file swaps the words as they appear.
   One line each: English | Arabic | Turkish.
   {1} stands for something that changes, {1n} for something with a number in it.
   To add a language, add its name below and one more column to every line. */

const WORDS = `
Student Management System | نظام إدارة الطلاب | Öğrenci Yönetim Sistemi
My School | مدرستي | Okulum
Home | الرئيسية | Ana sayfa
Students | الطلاب | Öğrenciler
Student | الطالب | Öğrenci
Teachers | المعلمون | Öğretmenler
Teacher | المعلم | Öğretmen
Principal | المدير | Müdür
Accountant | المحاسب | Muhasebeci
Doctor | الطبيب | Doktor
Librarian | أمين المكتبة | Kütüphaneci
Classes and courses | الصفوف والمواد | Sınıflar ve dersler
Grades | الدرجات | Notlar
Attendance | الحضور | Yoklama
Timetable | الجدول الدراسي | Ders programı
Homework | الواجبات | Ödevler
Calendar | التقويم | Takvim
Fees | الرسوم | Ücretler
Library | المكتبة | Kütüphane
Health | الصحة | Sağlık
Notices | الإعلانات | Duyurular
Reports | التقارير | Raporlar
How it works | كيف يعمل | Nasıl çalışır
Settings | الإعدادات | Ayarlar
Accounts | الحسابات | Hesaplar
My account | حسابي | Hesabım
My profile | ملفي | Profilim
People | الأشخاص | Kişiler
Learning | التعلّم | Öğrenim
School day | اليوم الدراسي | Okul günü
Office | المكتب | Ofis
More | المزيد | Diğer
Menu | القائمة | Menü
Main | القائمة الرئيسية | Ana menü
Search | بحث | Ara
Search students, teachers, courses | ابحث عن الطلاب والمعلمين والمواد | Öğrenci, öğretmen, ders ara
Nothing found. | لا توجد نتائج. | Sonuç bulunamadı.
Page | صفحة | Sayfa
Switch to dark mode | التبديل إلى الوضع الداكن | Koyu görünüme geç
Switch to light mode | التبديل إلى الوضع الفاتح | Açık görünüme geç
Language | اللغة | Dil
Sign in | تسجيل الدخول | Giriş yap
Sign out | تسجيل الخروج | Çıkış yap
One place for the whole school. Everyone signs in and sees their own part. | مكان واحد للمدرسة كلها. يسجّل كل شخص دخوله ويرى ما يخصه. | Bütün okul için tek bir yer. Herkes giriş yapar ve kendi bölümünü görür.
Just looking? Try it as | تريد التجربة فقط؟ ادخل بصفة | Sadece bakıyor musunuz? Şu rolle deneyin
This is a demo school with made-up people. A new account's password is {1}. | هذه مدرسة تجريبية وأشخاصها غير حقيقيين. كلمة مرور أي حساب جديد هي {1}. | Bu, hayali kişilerden oluşan bir deneme okuludur. Yeni hesapların şifresi: {1}.
That username or password is not right. | اسم المستخدم أو كلمة المرور غير صحيحة. | Kullanıcı adı veya şifre yanlış.
Username | اسم المستخدم | Kullanıcı adı
Password | كلمة المرور | Şifre
Password now | كلمة المرور الحالية | Şu anki şifre
New password | كلمة المرور الجديدة | Yeni şifre
New password again | كلمة المرور الجديدة مرة أخرى | Yeni şifre tekrar
At least 8 characters. | 8 أحرف على الأقل. | En az 8 karakter.
Use at least 8 characters. | استخدم 8 أحرف على الأقل. | En az 8 karakter kullanın.
Change password | تغيير كلمة المرور | Şifreyi değiştir
Password changed. | تم تغيير كلمة المرور. | Şifre değiştirildi.
Your password now is not right. | كلمة المرور الحالية غير صحيحة. | Şu anki şifreniz yanlış.
The two new passwords are different. | كلمتا المرور الجديدتان غير متطابقتين. | İki yeni şifre aynı değil.
This browser cannot change passwords here. Open the website online and try again. | لا يمكن لهذا المتصفح تغيير كلمة المرور هنا. افتح الموقع على الإنترنت وحاول مرة أخرى. | Bu tarayıcı burada şifre değiştiremiyor. Siteyi internetten açıp tekrar deneyin.
You chose your own password. | لقد اخترت كلمة مرورك بنفسك. | Kendi şifrenizi seçtiniz.
You still have the first password. Choose your own. | ما زلت تستخدم كلمة المرور الأولى. اختر كلمة خاصة بك. | Hâlâ ilk şifreyi kullanıyorsunuz. Kendi şifrenizi seçin.
Role | الدور | Rol
First password | كلمة المرور الأولى | İlk şifre
Their own | خاصة به | Kendi şifresi
Reset password | إعادة تعيين كلمة المرور | Şifreyi sıfırla
Password reset to {1}. | أُعيد تعيين كلمة المرور إلى {1}. | Şifre {1} olarak sıfırlandı.
Students and teachers get an account by themselves when you add them. | يحصل الطلاب والمعلمون على حساب تلقائيًا عند إضافتهم. | Öğrenci ve öğretmen eklediğinizde hesapları kendiliğinden açılır.
Add staff account | إضافة حساب موظف | Personel hesabı ekle
Account added. The first password is {1}. | تمت إضافة الحساب. كلمة المرور الأولى هي {1}. | Hesap eklendi. İlk şifre: {1}.
Account deleted. | تم حذف الحساب. | Hesap silindi.
Edit account | تعديل الحساب | Hesabı düzenle
Office staff | موظفو المكتب | Ofis personeli
No accounts here yet. | لا توجد حسابات هنا بعد. | Burada henüz hesap yok.
A username cannot have spaces. | لا يمكن أن يحتوي اسم المستخدم على مسافات. | Kullanıcı adında boşluk olamaz.
Someone already has that username. | اسم المستخدم هذا مستخدم بالفعل. | Bu kullanıcı adı zaten alınmış.
This page is not part of your account | هذه الصفحة ليست ضمن حسابك | Bu sayfa hesabınıza dahil değil
Back to Home | العودة إلى الرئيسية | Ana sayfaya dön
Good morning | صباح الخير | Günaydın
Good afternoon | مساء الخير | İyi günler
Good evening | مساء الخير | İyi akşamlar
Each flower is a student. The taller it stands, the higher their average. | كل زهرة هي طالب. كلما ارتفعت الزهرة ارتفع معدله. | Her çiçek bir öğrencidir. Çiçek ne kadar uzunsa ortalama o kadar yüksektir.
Each flower is a student. The taller it stands, the better they are doing. | كل زهرة هي طالب. كلما ارتفعت الزهرة كان أداؤه أفضل. | Her çiçek bir öğrencidir. Çiçek ne kadar uzunsa öğrenci o kadar iyidir.
Your garden is empty. Add a student to plant the first flower. | حديقتك فارغة. أضف طالبًا لتزرع أول زهرة. | Bahçeniz boş. İlk çiçeği dikmek için bir öğrenci ekleyin.
Part of the school | المرحلة الدراسية | Okul bölümü
Kindergarten | الروضة | Anaokulu
Primary | الابتدائية | İlkokul
Middle | المتوسطة | Ortaokul
High | الثانوية | Lise
Other | أخرى | Diğer
Pass {1n} | النجاح {1} | Geçme {1}
School average | معدل المدرسة | Okul ortalaması
Average | المعدل | Ortalama
Highest average | أعلى معدل | En yüksek ortalama
Below the pass mark | أقل من درجة النجاح | Geçme notunun altında
Today's lessons | دروس اليوم | Bugünün dersleri
Next up | التالي | Sıradaki
No lessons planned. | لا توجد دروس. | Planlanmış ders yok.
No lessons planned. Add some in Timetable. | لا توجد دروس. أضفها من الجدول الدراسي. | Planlanmış ders yok. Ders programından ekleyin.
Coming up | قريبًا | Yaklaşanlar
Nothing planned. | لا يوجد شيء قريبًا. | Planlanan bir şey yok.
Needs a hand | يحتاج إلى مساعدة | Desteğe ihtiyacı var
Everyone is doing well. | الجميع بخير. | Herkes iyi durumda.
needs practice | يحتاج إلى تدريب | alıştırma gerekiyor
average {1n} | المعدل {1} | ortalama {1}
attendance {1n} | الحضور {1} | devam {1}
{1n} overdue fee | رسوم متأخرة: {1} | {1} gecikmiş ücret
{1n} overdue fees | رسوم متأخرة: {1} | {1} gecikmiş ücret
Here is how the school fees are going. | هذا وضع رسوم المدرسة. | Okul ücretlerinin durumu burada.
Open Fees | افتح الرسوم | Ücretleri aç
Overdue fees | الرسوم المتأخرة | Gecikmiş ücretler
Nothing is overdue. | لا توجد رسوم متأخرة. | Gecikmiş ücret yok.
Here is how the students are feeling. | هذه حالة الطلاب الصحية. | Öğrencilerin sağlık durumu burada.
Open Health | افتح الصحة | Sağlığı aç
Visits this month | زيارات هذا الشهر | Bu ayki ziyaretler
With allergies | لديهم حساسية | Alerjisi olanlar
Latest visits | آخر الزيارات | Son ziyaretler
Here is what everyone is reading. | هذا ما يقرؤه الجميع. | Herkesin okudukları burada.
Open Library | افتح المكتبة | Kütüphaneyi aç
Books | الكتب | Kitaplar
Borrowed | المُعارة | Ödünç verilen
Coming back next | الكتب المنتظر إرجاعها | Sıradaki iadeler
This flower is yours. It is the same one your teachers see. | هذه الزهرة لك، وهي نفسها التي يراها معلموك. | Bu çiçek senin. Öğretmenlerin de aynı çiçeği görüyor.
My homework | واجباتي | Ödevlerim
Progress | التقدّم | Gelişim
Fees owed | الرسوم المستحقة | Ödenecek ücret
Full name | الاسم الكامل | Ad soyad
Class | الصف | Sınıf
No class | بلا صف | Sınıfsız
Grade so far (0 to 100) | الدرجة حتى الآن (0 إلى 100) | Şimdiye kadarki not (0-100)
Used until they have marks. Kindergarten shows it in words. | تُستخدم إلى أن تُسجَّل الدرجات. الروضة تعرضها بالكلمات. | Notları girilene kadar kullanılır. Anaokulunda sözle gösterilir.
Email | البريد الإلكتروني | E-posta
Phone | الهاتف | Telefon
Parent or guardian | ولي الأمر | Veli
Their phone | هاتفه | Velinin telefonu
Birthday | تاريخ الميلاد | Doğum tarihi
Notes | ملاحظات | Notlar
Status | الحالة | Durum
Graduated | متخرّج | Mezun
Graduated {1n} | تخرّج {1} | {1} mezunu
graduated {1n} | تخرّج {1} | {1} mezunu
No student matches that name or ID. | لا يوجد طالب بهذا الاسم أو الرقم. | Bu ad veya numarayla öğrenci yok.
No students here yet. | لا يوجد طلاب هنا بعد. | Burada henüz öğrenci yok.
ID {1n} | الرقم {1} | No {1}
Student, ID {1n} | طالب، الرقم {1} | Öğrenci, No {1}
All students | كل الطلاب | Tüm öğrenciler
Edit | تعديل | Düzenle
Delete | حذف | Sil
Edit {1} | تعديل {1} | Düzenle: {1}
Delete {1} | حذف {1} | Sil: {1}
Report card | بطاقة الدرجات | Karne
Report card, {1n} | بطاقة الدرجات، {1} | Karne, {1}
Graduate | تخريج | Mezun et
Final average is kept above. | المعدل النهائي محفوظ في الأعلى. | Son ortalama yukarıda saklanır.
No courses for this class yet. | لا توجد مواد لهذا الصف بعد. | Bu sınıfın henüz dersi yok.
Details | التفاصيل | Bilgiler
Nothing added yet. | لم تتم إضافة شيء بعد. | Henüz bir şey eklenmedi.
Last {1n} school days | آخر {1} أيام دراسية | Son {1} okul günü
Last  school days | آخر الأيام الدراسية | Son okul günleri
Here | حاضر | Geldi
Late | متأخر | Geç
Away | غائب | Gelmedi
Attendance has not been taken yet. | لم يُسجَّل الحضور بعد. | Henüz yoklama alınmadı.
Library books | كتب المكتبة | Kütüphane kitapları
Due {1n} | حتى {1} | Son gün {1}
No books borrowed. | لا توجد كتب مُعارة. | Ödünç alınan kitap yok.
Student not found | الطالب غير موجود | Öğrenci bulunamadı
They may have been deleted. | ربما تم حذفه. | Silinmiş olabilir.
{1n} student in school | عدد طلاب المدرسة: {1} | Okulda {1} öğrenci
{1n} students in school | عدد طلاب المدرسة: {1} | Okulda {1} öğrenci
{1n} student in your classes | عدد طلاب صفوفك: {1} | Sınıflarınızda {1} öğrenci
{1n} students in your classes | عدد طلاب صفوفك: {1} | Sınıflarınızda {1} öğrenci
{1n} student | الطلاب: {1} | {1} öğrenci
{1n} students | الطلاب: {1} | {1} öğrenci
Add student | إضافة طالب | Öğrenci ekle
Add a student | إضافة طالب | Öğrenci ekle
Name or ID | الاسم أو الرقم | Ad veya numara
All classes | كل الصفوف | Tüm sınıflar
Sort by | ترتيب حسب | Sırala
Name | الاسم | Ad
ID | الرقم | Numara
{1} added with ID {2n}. | تمت إضافة {1} بالرقم {2}. | {1} eklendi, No {2}.
Saved. | تم الحفظ. | Kaydedildi.
Save | حفظ | Kaydet
Cancel | إلغاء | Vazgeç
Close | إغلاق | Kapat
Undo | تراجع | Geri al
Restored. | تمت الاستعادة. | Geri alındı.
Graduate {1} | تخريج {1} | Mezun et: {1}
Graduation year | سنة التخرّج | Mezuniyet yılı
Their final average is kept and they leave their class. | يُحفظ معدله النهائي ويغادر صفه. | Son ortalaması saklanır ve sınıfından ayrılır.
Congratulations, {1}! | تهانينا، {1}! | Tebrikler, {1}!
Course | المادة | Ders
Letter | التقدير | Harf notu
No course grades to show. | لا توجد درجات لعرضها. | Gösterilecek ders notu yok.
Print or save as PDF | طباعة أو حفظ PDF | Yazdır veya PDF kaydet
No marks | لا درجات | Not yok
Passed | ناجح | Geçti
Failed | راسب | Kaldı
Doing very well | ممتاز | Çok iyi gidiyor
Doing well | جيد | İyi gidiyor
Needs practice | يحتاج إلى تدريب | Alıştırma gerekiyor
Subject | التخصص | Branş
Teaches | يدرّس | Verdiği dersler
Contact | التواصل | İletişim
No courses yet | لا توجد مواد بعد | Henüz ders yok
No courses yet. | لا توجد مواد بعد. | Henüz ders yok.
No teachers yet. | لا يوجد معلمون بعد. | Henüz öğretmen yok.
Add teacher | إضافة معلم | Öğretmen ekle
Add a teacher | إضافة معلم | Öğretmen ekle
Teacher added. | تمت إضافة المعلم. | Öğretmen eklendi.
Course name | اسم المادة | Ders adı
Not chosen | غير محدد | Seçilmedi
Room | القاعة | Derslik
Class name | اسم الصف | Sınıf adı
Kindergarten uses words instead of percentages. | تستخدم الروضة الكلمات بدلًا من النسب. | Anaokulunda yüzde yerine söz kullanılır.
Class average | معدل الصف | Sınıf ortalaması
No courses in this class yet. | لا توجد مواد في هذا الصف بعد. | Bu sınıfta henüz ders yok.
Start by adding a class, such as Grade 10. | ابدأ بإضافة صف، مثل الصف 10. | 10. sınıf gibi bir sınıf ekleyerek başlayın.
Add class | إضافة صف | Sınıf ekle
Add a class | إضافة صف | Sınıf ekle
Class added. | تمت إضافة الصف. | Sınıf eklendi.
Edit class | تعديل الصف | Sınıfı düzenle
{1} and its courses deleted. Its students were kept. | تم حذف {1} ومواده، وبقي طلابه. | {1} ve dersleri silindi. Öğrencileri duruyor.
Add course | إضافة مادة | Ders ekle
Add a course | إضافة مادة | Ders ekle
Course added. | تمت إضافة المادة. | Ders eklendi.
{1} deleted. | تم حذف {1}. | {1} silindi.
Final exam | الاختبار النهائي | Final sınavı
Add a class first, in Classes and courses. | أضف صفًا أولًا من صفحة الصفوف والمواد. | Önce Sınıflar ve dersler sayfasından sınıf ekleyin.
Add a course first, in Classes and courses. | أضف مادة أولًا من صفحة الصفوف والمواد. | Önce Sınıflar ve dersler sayfasından ders ekleyin.
You have no classes yet. | ليس لديك صفوف بعد. | Henüz sınıfınız yok.
Choose how each child is doing. It saves by itself. | اختر مستوى كل طفل. يُحفظ تلقائيًا. | Her çocuğun durumunu seçin. Kendiliğinden kaydedilir.
Type a mark from 0 to 100. It saves by itself. | اكتب درجة من 0 إلى 100. تُحفظ تلقائيًا. | 0 ile 100 arasında not yazın. Kendiliğinden kaydedilir.
Add assessment | إضافة تقييم | Değerlendirme ekle
No assessments yet. Add one to start marking. | لا توجد تقييمات بعد. أضف واحدًا لتبدأ. | Henüz değerlendirme yok. Başlamak için ekleyin.
No students in this class yet. | لا يوجد طلاب في هذا الصف بعد. | Bu sınıfta henüz öğrenci yok.
Grade | الدرجة | Not
Weight | الوزن | Ağırlık
Weight {1n} | الوزن {1} | Ağırlık {1}
How much it counts compared with the others. | أهميته مقارنة بالتقييمات الأخرى. | Diğerlerine göre ne kadar etkili olduğu.
Not marked | بلا تقييم | Not verilmedi
{1} mark for {2} | درجة {1} للطالب {2} | {2} için {1} notu
New assessment in {1} | تقييم جديد في {1} | Yeni değerlendirme: {1}
Assessment and its marks deleted. | تم حذف التقييم ودرجاته. | Değerlendirme ve notları silindi.
Grades must be a number between 0 and 100. | يجب أن تكون الدرجة رقمًا بين 0 و100. | Not 0 ile 100 arasında bir sayı olmalı.
This term | هذا الفصل | Bu dönem
Classwork | أعمال الصف | Sınıf çalışması
Test | اختبار | Test
Quiz | اختبار قصير | Kısa sınav
Midterm | اختبار نصفي | Ara sınav
Project | مشروع | Proje
{1n} here | حاضر {1} | {1} geldi
{1n} late | متأخر {1} | {1} geç
{1n} away | غائب {1} | {1} gelmedi
{1n} not marked | غير مسجّل {1} | {1} işaretlenmedi
Mark the rest as here | سجّل الباقين حاضرين | Kalanları geldi say
Everyone else marked as here. | تم تسجيل الباقين حاضرين. | Diğer herkes geldi sayıldı.
Date | التاريخ | Tarih
Choose a space to add or change a lesson. | اختر خانة لإضافة درس أو تغييره. | Ders eklemek veya değiştirmek için bir kutu seçin.
My lessons | دروسي | Derslerim
Time | الوقت | Saat
Free period | حصة فارغة | Boş ders
free | فارغة | boş
{1} already teaches {2} to {3} then. | {1} يدرّس {2} لـ {3} في هذا الوقت. | {1} o saatte {3} için {2} dersinde.
Sunday | الأحد | Pazar
Monday | الاثنين | Pazartesi
Tuesday | الثلاثاء | Salı
Wednesday | الأربعاء | Çarşamba
Thursday | الخميس | Perşembe
Friday | الجمعة | Cuma
Sun | أحد | Paz
Mon | اثنين | Pzt
Tue | ثلاثاء | Sal
Wed | أربعاء | Çar
Thu | خميس | Per
Fri | جمعة | Cum
Sat | سبت | Cmt
Download your homework, then hand it to your teacher. | حمّل واجبك ثم سلّمه إلى معلمك. | Ödevini indir, sonra öğretmenine teslim et.
Set homework | إضافة واجب | Ödev ver
Homework set. | تمت إضافة الواجب. | Ödev verildi.
Edit homework | تعديل الواجب | Ödevi düzenle
Homework deleted. | تم حذف الواجب. | Ödev silindi.
Due | موعد التسليم | Son gün
Handed in | التسليم | Teslim
Complete | مكتمل | Tamamlandı
Past due | انتهى الموعد | Süresi geçti
Yes | نعم | Evet
No | لا | Hayır
Not yet | ليس بعد | Henüz değil
Download | تحميل | İndir
{1n} of {2n} | {1} من {2} | {1} / {2}
No homework set. | لا توجد واجبات. | Verilmiş ödev yok.
Title | العنوان | Başlık
What to do | المطلوب | Yapılacaklar
Students can download this as a sheet. | يمكن للطلاب تحميله كورقة عمل. | Öğrenciler bunu çalışma kâğıdı olarak indirebilir.
Add a file | إضافة ملف | Dosya ekle
Change the file | تغيير الملف | Dosyayı değiştir
Remove the file | إزالة الملف | Dosyayı kaldır
Now: {1} | الحالي: {1} | Şu an: {1}
A PDF, picture or document, up to 300 KB. | ملف PDF أو صورة أو مستند حتى 300 كيلوبايت. | En fazla 300 KB'lık PDF, resim veya belge.
That file is too big. Choose one smaller than 300 KB. | الملف كبير جدًا. اختر ملفًا أصغر من 300 كيلوبايت. | Dosya çok büyük. 300 KB'tan küçük bir dosya seçin.
That file could not be read. | تعذّرت قراءة الملف. | Dosya okunamadı.
Who handed it in? | من سلّم الواجب؟ | Kimler teslim etti?
Choose a day to add an exam, event, meeting or holiday. | اختر يومًا لإضافة اختبار أو نشاط أو اجتماع أو عطلة. | Sınav, etkinlik, toplantı veya tatil eklemek için bir gün seçin.
Previous month | الشهر السابق | Önceki ay
Next month | الشهر التالي | Sonraki ay
Today | اليوم | Bugün
Add | إضافة | Ekle
Add to {1n} | إضافة إلى {1} | Ekle: {1}
Add to calendar | إضافة إلى التقويم | Takvime ekle
This month | هذا الشهر | Bu ay
Nothing planned this month. | لا يوجد شيء هذا الشهر. | Bu ay planlanan bir şey yok.
Removed from the calendar. | تمت الإزالة من التقويم. | Takvimden kaldırıldı.
Type | النوع | Tür
Exam | اختبار | Sınav
Event | نشاط | Etkinlik
Meeting | اجتماع | Toplantı
Holiday | عطلة | Tatil
Homework due | تسليم واجب | Ödev teslimi
Exams and deadlines | الاختبارات والمواعيد | Sınavlar ve teslimler
Everything you need to get ready for. | كل ما عليك الاستعداد له. | Hazırlanman gereken her şey.
Add exam, quiz or project | إضافة اختبار أو مشروع | Sınav, kısa sınav veya proje ekle
Exam schedule | جدول الاختبارات | Sınav takvimi
Quiz timeline | الخط الزمني للاختبارات القصيرة | Kısa sınav çizelgesi
Project deadlines | مواعيد تسليم المشاريع | Proje teslim tarihleri
No exams here. | لا توجد اختبارات هنا. | Burada sınav yok.
No quizzes here. | لا توجد اختبارات قصيرة هنا. | Burada kısa sınav yok.
No projects here. | لا توجد مشاريع هنا. | Burada proje yok.
Days left | الأيام المتبقية | Kalan gün
{1n} days left | باقي {1} يوم | {1} gün kaldı
Tomorrow | غدًا | Yarın
Finished | انتهى | Bitti
Exams | الاختبارات | Sınavlar
Quizzes | الاختبارات القصيرة | Kısa sınavlar
Projects | المشاريع | Projeler
For example: Chapter 3, or Final exam. | مثال: الفصل 3 أو الاختبار النهائي. | Örnek: 3. bölüm veya final sınavı.
Exams need a time. | الاختبارات تحتاج إلى وقت. | Sınavlar için saat gerekir.
What to study or do | ما يجب دراسته أو عمله | Çalışılacak veya yapılacaklar
Choose a time for the exam. | اختر وقتًا للاختبار. | Sınav için bir saat seçin.
{1} already has an exam then: {2}. | لدى {1} اختبار آخر في هذا الوقت: {2}. | {1} için o saatte başka bir sınav var: {2}.
Added to the schedule. | تمت الإضافة إلى الجدول. | Takvime eklendi.
Removed from the schedule. | تمت الإزالة من الجدول. | Takvimden kaldırıldı.
Short quiz | اختبار قصير | Kısa sınav
Bring a pencil. | أحضر قلم رصاص. | Kurşun kalem getir.
Chapter 3 quiz | اختبار الفصل 3 | 3. bölüm sınavı
Read chapter 3 again. | راجع الفصل 3. | 3. bölümü tekrar oku.
Group project | مشروع جماعي | Grup projesi
Work in groups of two or three. | اعملوا في مجموعات من اثنين أو ثلاثة. | İki veya üç kişilik gruplarla çalışın.
Final project | المشروع النهائي | Final projesi
Hand in your work and a short summary. | سلّم عملك مع ملخص قصير. | Çalışmanı kısa bir özetle teslim et.
Term exam | اختبار الفصل | Dönem sınavı
Keeps a record of payments. It does not take money. | يسجّل المدفوعات فقط ولا يستلم المال. | Ödemelerin kaydını tutar. Para almaz.
Pay at the school office. | ادفع في مكتب المدرسة. | Ödemeyi okul ofisinde yapın.
Add fee | إضافة رسوم | Ücret ekle
Add a fee | إضافة رسوم | Ücret ekle
Fee | الرسوم | Ücret
Received | المستلَم | Alınan
Still owed | المتبقي | Kalan
Overdue | متأخرة | Gecikmiş
Paid | مدفوعة | Ödendi
Open | مستحقة | Bekliyor
Not due yet | لم يحن موعدها | Günü gelmedi
Show | عرض | Göster
All fees | كل الرسوم | Tüm ücretler
No fees to show. | لا توجد رسوم لعرضها. | Gösterilecek ücret yok.
Record payment | تسجيل دفعة | Ödeme kaydet
Record a payment | تسجيل دفعة | Ödeme kaydet
Record | تسجيل | Kaydet
Payment recorded. | تم تسجيل الدفعة. | Ödeme kaydedildi.
Fee deleted. | تم حذف الرسوم. | Ücret silindi.
Add a student first. | أضف طالبًا أولًا. | Önce bir öğrenci ekleyin.
For | إلى | Kime
Everyone in {1} | كل طلاب {1} | {1} sınıfındaki herkes
What for | السبب | Ne için
Amount | المبلغ | Tutar
Amount ({1n} owed) | المبلغ (المتبقي {1}) | Tutar (kalan {1})
There are no students in that class. | لا يوجد طلاب في هذا الصف. | O sınıfta öğrenci yok.
{1n} fee added. | تمت إضافة الرسوم: {1}. | {1} ücret eklendi.
{1n} fees added. | تمت إضافة الرسوم: {1}. | {1} ücret eklendi.
The payment must be more than zero. | يجب أن تكون الدفعة أكبر من صفر. | Ödeme sıfırdan büyük olmalı.
That is more than the {1n} still owed. | هذا أكثر من المبلغ المتبقي {1}. | Bu, kalan {1} tutarından fazla.
Term fee | رسوم الفصل | Dönem ücreti
Book | الكتاب | Kitap
On the shelf | على الرف | Rafta
Borrowed by | المستعير | Ödünç alan
You have it | لديك | Sizde
Nobody | لا أحد | Kimse
Return | إرجاع | İade
Lend | إعارة | Ödünç ver
Lend {1} | إعارة {1} | Ödünç ver: {1}
Bring back by | يُعاد قبل | Son iade günü
No books yet. | لا توجد كتب بعد. | Henüz kitap yok.
Add book | إضافة كتاب | Kitap ekle
Add a book | إضافة كتاب | Kitap ekle
Edit book | تعديل الكتاب | Kitabı düzenle
Book deleted. | تم حذف الكتاب. | Kitap silindi.
Author | المؤلف | Yazar
Copies | النسخ | Kopya sayısı
{1n} copies are borrowed right now. | عدد النسخ المُعارة الآن: {1}. | Şu anda {1} kopya ödünçte.
No student to lend it to. | لا يوجد طالب لإعارته. | Ödünç verilecek öğrenci yok.
{1} returned. | تم إرجاع {1}. | {1} iade edildi.
Only the doctor, the principal and the student can open a health card. | لا يفتح البطاقة الصحية إلا الطبيب والمدير والطالب نفسه. | Sağlık kartını yalnızca doktor, müdür ve öğrencinin kendisi açabilir.
Health card | البطاقة الصحية | Sağlık kartı
Edit health card | تعديل البطاقة الصحية | Sağlık kartını düzenle
Blood type | فصيلة الدم | Kan grubu
Not known | غير معروفة | Bilinmiyor
Allergies | الحساسية | Alerjiler
Long-term conditions | حالات مزمنة | Süregelen rahatsızlıklar
Visits to the doctor | زيارات الطبيب | Doktor ziyaretleri
Last visit | آخر زيارة | Son ziyaret
Add visit | إضافة زيارة | Ziyaret ekle
Reason | السبب | Neden
What was done | ما تم فعله | Yapılanlar
No visits yet. | لا توجد زيارات بعد. | Henüz ziyaret yok.
Visit added. | تمت إضافة الزيارة. | Ziyaret eklendi.
Visit deleted. | تم حذف الزيارة. | Ziyaret silindi.
Delete visit | حذف الزيارة | Ziyareti sil
Write a notice | كتابة إعلان | Duyuru yaz
Edit notice | تعديل الإعلان | Duyuruyu düzenle
Message | الرسالة | Mesaj
Show on Home | عرض في الرئيسية | Ana sayfada göster
Post | نشر | Yayınla
{1n}, on Home | {1}، في الرئيسية | {1}, ana sayfada
No notices yet. | لا توجد إعلانات بعد. | Henüz duyuru yok.
Notice deleted. | تم حذف الإعلان. | Duyuru silindi.
{1n} of {2n} student with grades are passing. | الناجحون: {1} من {2}. | Notu olan {2} öğrenciden {1} tanesi geçiyor.
{1n} of {2n} students with grades are passing. | الناجحون: {1} من {2}. | Notu olan {2} öğrenciden {1} tanesi geçiyor.
Reports fill in as you add grades. | تمتلئ التقارير كلما أضفت درجات. | Not ekledikçe raporlar dolar.
Download as spreadsheet | تحميل كجدول بيانات | Tablo olarak indir
Students by letter grade | الطلاب حسب التقدير | Harf notuna göre öğrenciler
Attendance by day | الحضور حسب اليوم | Güne göre devam
Kindergarten progress | تقدّم الروضة | Anaokulu gelişimi
Honour roll | لوحة الشرف | Onur listesi
No grades yet. | لا توجد درجات بعد. | Henüz not yok.
{1}, course averages | {1}، معدلات المواد | {1}, ders ortalamaları
Attendance % | نسبة الحضور % | Devam %
The system finds and ranks students with the two algorithms from our OOP project. Watch them run. | يبحث النظام عن الطلاب ويرتبهم بالخوارزميتين من مشروع البرمجة كائنية التوجه. شاهدهما تعملان. | Sistem, OOP projemizdeki iki algoritmayla öğrencileri bulur ve sıralar. Çalışmalarını izleyin.
Algorithm | الخوارزمية | Algoritma
Bubble sort | الترتيب الفقاعي | Kabarcık sıralama
Linear search | البحث الخطي | Doğrusal arama
Compare two neighbours. If the left grade is lower, swap them. Repeat until nothing moves. | قارن بين جارين. إذا كانت الدرجة اليسرى أقل، بدّل بينهما. كرّر حتى لا يتحرك شيء. | İki komşuyu karşılaştır. Soldaki not düşükse yerlerini değiştir. Hiçbir şey oynamayana kadar tekrarla.
Start at the first student and check each one until you find who you want. | ابدأ بأول طالب وافحص واحدًا تلو الآخر حتى تجد من تريد. | İlk öğrenciden başla ve aradığını bulana kadar tek tek kontrol et.
Play | تشغيل | Oynat
Pause | إيقاف | Duraklat
One step | خطوة واحدة | Bir adım
Shuffle | خلط | Karıştır
Not sorted yet. Press Play. | غير مرتّب بعد. اضغط تشغيل. | Henüz sıralı değil. Oynat'a basın.
Sorted from highest to lowest. | مرتّب من الأعلى إلى الأدنى. | Yüksekten düşüğe sıralandı.
{1n}: swapped. | {1}: تم التبديل. | {1}: yer değiştirdi.
{1n}: already in order. | {1}: الترتيب صحيح. | {1}: zaten sıralı.
Type a name or ID, then press Play. | اكتب اسمًا أو رقمًا ثم اضغط تشغيل. | Bir ad veya numara yazıp Oynat'a basın.
Found {1} after {2n} check. | وُجد {1} بعد {2} فحص. | {1}, {2} kontrolde bulundu.
Found {1} after {2n} checks. | وُجد {1}، عدد الفحوص: {2}. | {1}, {2} kontrolde bulundu.
{1}? No, next. | {1}؟ لا، التالي. | {1}? Hayır, sıradaki.
Checked all {1n}. Not found. | تم فحص الكل ({1}). غير موجود. | {1} kişinin hepsi kontrol edildi. Bulunamadı.
Add at least two students with grades to try this. | أضف طالبين على الأقل لديهما درجات للتجربة. | Denemek için notu olan en az iki öğrenci ekleyin.
The classes behind it | الأصناف البرمجية خلفه | Arkasındaki sınıflar
Student and Teacher | Student و Teacher | Student ve Teacher
Keeps the name and ID private and checks every change. This is encapsulation. | يحفظ الاسم والرقم بشكل خاص ويفحص كل تغيير. هذا هو التغليف. | Adı ve numarayı gizli tutar, her değişikliği denetler. Buna kapsülleme denir.
Extend Person, then add their own details. This is inheritance. | يرثان Person ثم يضيفان تفاصيلهما. هذه هي الوراثة. | Person sınıfını genişletip kendi bilgilerini ekler. Buna kalıtım denir.
Extends Student and adds a graduation year. | يرث Student ويضيف سنة التخرّج. | Student sınıfını genişletir ve mezuniyet yılı ekler.
Holds the list of students and does the searching and sorting. This is association. | يحمل قائمة الطلاب ويبحث فيها ويرتبها. هذا هو الارتباط. | Öğrenci listesini tutar, arar ve sıralar. Buna ilişkilendirme denir.
Links a username to a person and a role. The role decides which pages open. | يربط اسم المستخدم بشخص ودور. الدور يحدد الصفحات التي تُفتح. | Kullanıcı adını bir kişiye ve role bağlar. Hangi sayfaların açılacağını rol belirler.
Rose | جوري | Gül
Tulip | توليب | Lale
Lily | زنبق | Zambak
Daisy | أقحوان | Papatya
Iris | سوسن | Süsen
Jasmine | ياسمين | Yasemin
Violet | بنفسج | Menekşe
Poppy | خشخاش | Gelincik
School name | اسم المدرسة | Okul adı
Pass mark | درجة النجاح | Geçme notu
Currency sign | رمز العملة | Para birimi simgesi
School week | الأسبوع الدراسي | Okul haftası
Monday to Friday | الاثنين إلى الجمعة | Pazartesiden cumaya
Sunday to Thursday | الأحد إلى الخميس | Pazardan perşembeye
Colours | الألوان | Renkler
Match my computer | مثل جهازي | Bilgisayarımla aynı
Light (blush) | فاتح (وردي) | Açık (pembe)
Dark (midnight rose) | داكن (وردة الليل) | Koyu (gece gülü)
Lesson start times | أوقات بدء الدروس | Ders başlangıç saatleri
Separate them with commas. | افصل بينها بفواصل. | Virgülle ayırın.
Save settings | حفظ الإعدادات | Ayarları kaydet
Settings saved. | تم حفظ الإعدادات. | Ayarlar kaydedildi.
Your timetable uses {1n} lesson times. Clear the later lessons first. | يستخدم جدولك {1} أوقات. احذف الدروس الأخيرة أولًا. | Programınız {1} ders saati kullanıyor. Önce son dersleri silin.
Your data | بياناتك | Verileriniz
Everything is stored in this browser on this computer. The sign-in decides what each person sees, but it cannot protect real private information, so use made-up people. Download a backup now and then, and use it to move to another computer. | كل شيء محفوظ في هذا المتصفح على هذا الجهاز. تسجيل الدخول يحدد ما يراه كل شخص، لكنه لا يحمي معلومات خاصة حقيقية، لذلك استخدم أشخاصًا غير حقيقيين. حمّل نسخة احتياطية من وقت لآخر، واستخدمها للانتقال إلى جهاز آخر. | Her şey bu bilgisayardaki bu tarayıcıda saklanır. Giriş, herkesin ne göreceğini belirler ama gerçek özel bilgileri koruyamaz; bu yüzden hayali kişiler kullanın. Ara sıra yedek indirin ve başka bilgisayara geçmek için onu kullanın.
Download backup | تحميل نسخة احتياطية | Yedek indir
Restore a backup | استعادة نسخة احتياطية | Yedeği geri yükle
Start empty | البدء من الصفر | Boş başla
Load sample data | تحميل بيانات تجريبية | Örnek verileri yükle
Backup restored. | تمت استعادة النسخة الاحتياطية. | Yedek geri yüklendi.
That file is not a backup from this system. | هذا الملف ليس نسخة احتياطية من هذا النظام. | Bu dosya bu sistemin yedeği değil.
All records cleared. | تم حذف كل السجلات. | Tüm kayıtlar silindi.
Sample data loaded. | تم تحميل البيانات التجريبية. | Örnek veriler yüklendi.
Could not save: this browser is blocking or out of storage. Download a backup from Settings. | تعذّر الحفظ: المتصفح يمنع التخزين أو امتلأت مساحته. حمّل نسخة احتياطية من الإعدادات. | Kaydedilemedi: tarayıcı depolamayı engelliyor veya yer kalmadı. Ayarlardan yedek indirin.
Saved data could not be read, so sample data was loaded. A copy of the old data was kept. | تعذّرت قراءة البيانات المحفوظة، فتم تحميل بيانات تجريبية مع الاحتفاظ بنسخة من القديمة. | Kayıtlı veriler okunamadı, örnek veriler yüklendi. Eski verilerin bir kopyası saklandı.
Please enter a name. | الرجاء إدخال اسم. | Lütfen bir ad girin.
Grade {1n} | الصف {1} | {1}. Sınıf
Garden room | غرفة الحديقة | Bahçe odası
Room {1n} | قاعة {1} | Derslik {1}
Reading and stories | القراءة والقصص | Okuma ve hikâyeler
Numbers | الأرقام | Sayılar
Art | الفنون | Resim
Music | الموسيقى | Müzik
Nature | الطبيعة | Doğa
Reading | القراءة | Okuma
Mathematics | الرياضيات | Matematik
Science | العلوم | Fen bilimleri
Sports | الرياضة | Beden eğitimi
English | اللغة الإنجليزية | İngilizce
History | التاريخ | Tarih
Computer Science | علوم الحاسوب | Bilgisayar bilimi
Physics | الفيزياء | Fizik
Biology | الأحياء | Biyoloji
Parent of {1} | ولي أمر {1} | {1} velisi
Quadratic equations, page 42 | المعادلات التربيعية، صفحة 42 | İkinci dereceden denklemler, sayfa 42
Solve questions 1 to 8. Show every step. | حل الأسئلة من 1 إلى 8 مع توضيح كل خطوة. | 1-8. soruları çözün. Her adımı gösterin.
Bubble sort worksheet | ورقة عمل الترتيب الفقاعي | Kabarcık sıralama çalışma kâğıdı
Sort 7, 3, 9, 1, 5 from highest to lowest. Write the list after every swap. | رتّب 7، 3، 9، 1، 5 من الأعلى إلى الأدنى. اكتب القائمة بعد كل تبديل. | 7, 3, 9, 1, 5 sayılarını yüksekten düşüğe sıralayın. Her değişimden sonra listeyi yazın.
Read chapter 4 together | اقرؤوا الفصل 4 معًا | 4. bölümü birlikte okuyun
Read with someone at home, then draw your favourite part. | اقرأ مع أحد في البيت ثم ارسم الجزء المفضل لديك. | Evde biriyle oku, sonra en sevdiğin bölümü çiz.
Poster about an old city | ملصق عن مدينة قديمة | Eski bir şehir hakkında poster
Choose one old city. Show where it is, who lived there and why it mattered. | اختر مدينة قديمة. وضّح أين تقع ومن عاش فيها ولماذا كانت مهمة. | Eski bir şehir seçin. Nerede olduğunu, kimlerin yaşadığını ve neden önemli olduğunu gösterin.
Essay on a book you love | مقال عن كتاب تحبه | Sevdiğin bir kitap üzerine yazı
Write about 300 words. Say what happens and why you would lend it to a friend. | اكتب نحو 300 كلمة. احكِ ما يحدث ولماذا تعيره لصديق. | Yaklaşık 300 kelime yaz. Neler olduğunu ve neden bir arkadaşına ödünç vereceğini anlat.
Lab report | تقرير المختبر | Laboratuvar raporu
Write what you did, what you saw and what you learned. | اكتب ما فعلته وما رأيته وما تعلمته. | Ne yaptığını, ne gördüğünü ve ne öğrendiğini yaz.
Kindergarten picnic | نزهة الروضة | Anaokulu pikniği
Parents evening | أمسية أولياء الأمور | Veli toplantısı
Science fair | معرض العلوم | Bilim fuarı
Welcome | أهلًا وسهلًا | Hoş geldiniz
These are sample records. Explore, then choose Start empty in Settings. | هذه بيانات تجريبية. استكشف الموقع ثم اختر «البدء من الصفر» من الإعدادات. | Bunlar örnek kayıtlar. Gezinin, sonra Ayarlar'dan Boş başla'yı seçin.
This is a sample school. Look around and try things. | هذه مدرسة تجريبية. تجوّل وجرّب ما تشاء. | Bu örnek bir okul. Gezinin ve deneyin.
Science fair sign-up | التسجيل في معرض العلوم | Bilim fuarı kaydı
Hand your project idea to your science teacher this week. | سلّم فكرة مشروعك إلى معلم العلوم هذا الأسبوع. | Proje fikrini bu hafta fen öğretmenine ver.
Peanuts | الفول السوداني | Yer fıstığı
Milk | الحليب | Süt
Bee stings | لسعات النحل | Arı sokması
Pollen | حبوب اللقاح | Polen
Asthma, carries an inhaler | ربو، يحمل بخاخًا | Astım, inhaler taşıyor
Headache | صداع | Baş ağrısı
Rested for 20 minutes | استراح 20 دقيقة | 20 dakika dinlendi
Scraped knee | خدش في الركبة | Dizi sıyrıldı
Cleaned and covered | تم التنظيف والتضميد | Temizlendi ve sarıldı
Stomach ache | ألم في المعدة | Karın ağrısı
Went home early | عاد إلى البيت مبكرًا | Eve erken gitti
Eye test | فحص النظر | Göz muayenesi
All fine | كل شيء سليم | Her şey yolunda
`;

const Lang = {
  KEY: 'sms.language',
  names: { en: 'English', ar: 'العربية', tr: 'Türkçe' },
  get now() { return this.names[document.documentElement.lang] ? document.documentElement.lang : 'en'; },
  // Arabic month names, but the same 1 2 3 as the rest of the page.
  get locale() { return { en: 'en', ar: 'ar-u-nu-latn', tr: 'tr' }[this.now]; },
  exact: new Map(), patterns: [], done: new Map(),

  choose(language) {
    try { localStorage.setItem(this.KEY, language); } catch { return toast('Could not save: this browser is blocking or out of storage. Download a backup from Settings.'); }
    location.reload();
  },
  start() {
    if (this.now === 'en') return;
    const column = Object.keys(this.names).indexOf(this.now);
    for (const line of WORDS.trim().split('\n')) {
      const cells = line.split(' | '), english = cells[0], theirs = cells[column];
      if (!/\{\d/.test(english)) { this.exact.set(english, theirs); continue; }
      const safe = english.replace(/[.*+?^$()|[\]\\]/g, '\\$&');
      this.patterns.push([new RegExp('^' + safe.replace(/\{\d(n?)\}/g, (_, n) => n ? '(.*\\d.*?)' : '(.+?)') + '$', 's'), theirs]);
    }
    // The most detailed sentence is tried first.
    this.patterns.sort((a, b) => b[0].source.length - a[0].source.length);
    // Whatever a page, form or message puts on the screen is translated before it is painted.
    const watch = { childList: true, subtree: true, attributes: true, attributeFilter: ['title', 'aria-label', 'placeholder', 'data-l'] };
    const observer = new MutationObserver(changes => {
      for (const c of changes) if (c.type === 'attributes') this.attributes(c.target); else c.addedNodes.forEach(n => this.translate(n));
      observer.takeRecords();        // our own changes need no second look
    });
    this.translate(document.body);
    observer.observe(document.body, watch);
  },
  translate(node) {
    if (node.nodeType === 3) { if (!node.parentElement?.closest('[translate=no], .who b, textarea, script, style')) this.text(node); return; }
    if (node.nodeType !== 1) return;
    const walk = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    do { const n = walk.currentNode; if (n.nodeType === 3) this.translate(n); else this.attributes(n); } while (walk.nextNode());
  },
  text(node) {
    const [, before, words, after] = /^(\s*)([^]*?)(\s*)$/.exec(node.nodeValue), changed = t(words);
    if (changed !== words) node.nodeValue = before + changed + after;
  },
  attributes(el) {
    for (const name of ['title', 'aria-label', 'placeholder', 'data-l']) {
      const words = el.getAttribute(name), changed = words && t(words);
      if (words && changed !== words) el.setAttribute(name, changed);
    }
  },
};

/* Translate one piece of text. Anything not in the list, such as a name, stays as it is. */
function t(words) {
  if (!Lang.exact.size || !/[a-z]/i.test(words)) return words;
  if (!Lang.done.has(words)) Lang.done.set(words, findWords(words));
  return Lang.done.get(words);
}
function findWords(words) {
  const same = Lang.exact.get(words);
  if (same) return same;
  for (const [shape, theirs] of Lang.patterns) {
    const found = shape.exec(words);
    if (found) return theirs.replace(/\{(\d)\}/g, (_, n) => t(found[n]));
  }
  // "Mathematics, Grade 10" and "Next up: Monday" are translated piece by piece.
  for (const mark of [': ', ', ']) if (words.includes(mark)) return words.split(mark).map(t).join(mark === ', ' && Lang.now === 'ar' ? '، ' : mark);
  return words;
}
