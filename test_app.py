from playwright.sync_api import sync_playwright
import time
import os

def run():
    print("Running tests...")
    if not os.path.exists('test_report'):
        os.makedirs('test_report')

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={'width': 1280, 'height': 800})
        page = context.new_page()
        
        # 监听控制台日志
        page.on("console", lambda msg: print(f"Browser Console: {msg.text}"))
        page.on("pageerror", lambda err: print(f"Browser Error: {err}"))
        
        # 1. 访问引导页 (Landing Page)
        print("Step 1: Visiting Landing Page...")
        page.goto('http://localhost:5173')
        
        # 等待引导页元素加载
        try:
            page.wait_for_selector('text=Design Patterns', timeout=5000)
            page.wait_for_selector('text=Start Exploring', timeout=5000)
        except Exception as e:
            print(f"  - Timeout waiting for Landing Page elements: {e}")
            page.screenshot(path='test_report/error_landing.png')
            browser.close()
            return

        page.wait_for_timeout(2000) # 等待入场动画
        page.screenshot(path='test_report/0_landing.png')
        print("  - Screenshot saved: test_report/0_landing.png")

        # 2. 点击进入列表页
        print("Step 2: Clicking 'Start Exploring'...")
        page.click('text=Start Exploring')
        
        # 等待列表页加载
        try:
            page.wait_for_url('**/patterns')
            page.wait_for_selector('text=全部模式', timeout=5000)
        except Exception as e:
            print(f"  - Timeout waiting for Patterns Page: {e}")
            page.screenshot(path='test_report/error_patterns.png')
            browser.close()
            return
            
        page.wait_for_timeout(1000)
        page.screenshot(path='test_report/1_home.png')
        print("  - Screenshot saved: test_report/1_home.png")

        # 3. 测试搜索功能
        print("Step 3: Testing Search Function...")
        search_input = page.locator('input[placeholder*="搜索"]')
        if search_input.count() > 0:
            search_input.fill("单例")
            page.wait_for_timeout(1000)
            page.screenshot(path='test_report/2_search_result.png')
            print("  - Screenshot saved: test_report/2_search_result.png")
            
            results = page.locator('a[href^="/pattern/"]')
            count = results.count()
            print(f"  - Found {count} results for '单例'")
        else:
            print("  - Search input not found!")

        # 4. 进入详情页
        print("Step 4: Visiting Detail Page...")
        first_card = page.locator('a[href^="/pattern/"]').first
        if first_card.count() > 0:
            first_card.click()
            # 等待 main 下的 h1
            try:
                page.wait_for_selector('main h1', timeout=5000)
            except:
                print("Timeout waiting for main h1")

            page.wait_for_timeout(1000)
            page.screenshot(path='test_report/3_detail.png')
            print("  - Screenshot saved: test_report/3_detail.png")
            
            # 获取 main 下的 h1
            h1 = page.locator('main h1').text_content()
            print(f"  - Detail Page H1: {h1}")
        else:
            print("  - No cards found to click!")
        
        # 5. 测试主题切换
        print("Step 5: Testing Dark Mode...")
        theme_btn = page.locator('button[title="Dark Mode"]')
        if theme_btn.count() > 0:
            theme_btn.click()
            page.wait_for_timeout(1000)
            page.screenshot(path='test_report/4_dark_mode.png')
            print("  - Screenshot saved: test_report/4_dark_mode.png")
        else:
            print("  - Dark Mode button not found!")

        browser.close()
        print("Test Suite Completed Successfully!")

if __name__ == '__main__':
    run()
