from playwright.sync_api import sync_playwright
from pathlib import Path
U='https://wink.local/'
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1366,'height':950},device_scale_factor=1)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    from urllib.parse import urlparse
    from mimetypes import guess_type
    root=Path('/mnt/data/InformatikWerkstatt_Winkeralphabet_v1.0')
    def respond(route):
        path=urlparse(route.request.url).path.lstrip('/') or 'index.html'
        file=root/path
        if not file.is_file() or root not in file.resolve().parents:
            return route.fulfill(status=404,body='Not found')
        return route.fulfill(status=200,body=file.read_bytes(),content_type=guess_type(str(file))[0] or 'application/octet-stream')
    page.route('https://wink.local/**',respond)
    page.goto(U,wait_until='networkidle')
    page.screenshot(path='/mnt/data/iw_start.png',full_page=True)
    page.locator('#studentName').fill('Testkind')
    page.locator('#courseCode').fill('WINK5')
    page.locator('#studentLogin button[type=submit]').click()
    print('student area visible',page.locator('#studentArea').is_visible())
    print('title',page.locator('#missionMain h2').inner_text())
    page.locator('[data-m1="zeichen"]').click()
    page.locator('#doneM1').click()
    print('mission2 title',page.locator('#missionMain h2').inner_text())
    page.locator('[data-m2="q1:b"]').click(); page.locator('[data-m2="q2:nein"]').click(); page.locator('[data-m2="q3:regel"]').click()
    page.locator('#doneM2').click()
    print('mission3 title',page.locator('#missionMain h2').inner_text())
    page.screenshot(path='/mnt/data/iw_m3.png',full_page=True)
    # test one correct pose: A SW + S defaults
    page.locator('#checkPose').click()
    print('post A',page.locator('#missionMain h3').first.inner_text())
    # teacher demo: logout then teacher tab
    page.locator('#logoutBtn').click();page.locator('#teacherTab').click()
    page.locator('#teacherLogin button[type=submit]').click()
    print('teacher area visible',page.locator('#teacherArea').is_visible())
    print('student rows', page.locator('#studentRows tr').count())
    page.screenshot(path='/mnt/data/iw_teacher.png',full_page=True)
    print('errors',errors)
    browser.close()