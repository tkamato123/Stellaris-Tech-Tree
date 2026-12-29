using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

[assembly: AssemblyTitle("群星科技树")]
[assembly: AssemblyProduct("群星科技树 · Stellaris Tech Atlas")]
[assembly: AssemblyDescription("群星 4.6.2 中文科技树与研究规划工具")]
[assembly: AssemblyVersion("2.1.40602.0")]
[assembly: AssemblyFileVersion("2.1.040602")]
[assembly: AssemblyInformationalVersion("2.1.040602")]

internal static class Program
{
    public static readonly string Root = AppDomain.CurrentDomain.BaseDirectory;
    public static readonly string Web = Path.Combine(Root, "web");
    private static readonly string Index = Path.Combine(Web, "index.html");

    [STAThread]
    private static void Main()
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        if (!File.Exists(Index))
        {
            MessageBox.Show("找不到 web\\index.html。请完整解压后再启动。", "群星科技树",
                MessageBoxButtons.OK, MessageBoxIcon.Error);
            return;
        }
        try { StartDesktop(); }
        catch (Exception ex) { BrowserFallback(ex.Message); }
    }

    [MethodImpl(MethodImplOptions.NoInlining)]
    private static void StartDesktop()
    {
        using (var app = new AtlasWindow()) Application.Run(app);
    }

    public static void Open(string target)
    {
        Process.Start(new ProcessStartInfo(target) { UseShellExecute = true });
    }

    public static void BrowserFallback(string reason)
    {
        var msg = "桌面视图未能启动。请确认已安装 Microsoft Edge WebView2 运行时，并保留程序附带的三个 DLL 文件。\n\n" +
            reason + "\n\n是否改用默认浏览器打开？浏览器与桌面版的本地进度彼此独立，可通过导入和导出存档转移。";
        if (MessageBox.Show(msg, "群星科技树", MessageBoxButtons.YesNo, MessageBoxIcon.Warning) != DialogResult.Yes) return;
        try { Open(Index); }
        catch (Exception ex)
        {
            MessageBox.Show("请用浏览器打开 web\\index.html。\n" + ex.Message, "群星科技树",
                MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }
}

internal sealed class AtlasWindow : Form
{
    private const string Host = "atlas.localhost";
    private const string Url = "https://" + Host + "/index.html";
    private readonly WebView2 view = new WebView2();
    private readonly BackupStore store = new BackupStore(Program.Root);
    private bool failed;

    [DllImport("dwmapi.dll")]
    private static extern int DwmSetWindowAttribute(IntPtr hwnd, int attribute, ref int value, int size);

    public AtlasWindow()
    {
        Text = "群星科技树 2.1.040602  ·  Stellaris 4.6.2";
        Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        BackColor = Color.FromArgb(10, 16, 26);
        StartPosition = FormStartPosition.CenterScreen;
        AutoScaleMode = AutoScaleMode.None;
        var area = Screen.FromPoint(Cursor.Position).WorkingArea;
        MinimumSize = new Size(Math.Min(860, area.Width), Math.Min(560, area.Height));
        Size = new Size(Math.Min(1600, area.Width * 9 / 10), Math.Min(1000, area.Height * 9 / 10));
        WindowState = FormWindowState.Maximized;
        view.DefaultBackgroundColor = BackColor;
        view.Dock = DockStyle.Fill;
        Controls.Add(view);
    }

    protected override async void OnShown(EventArgs e)
    {
        base.OnShown(e);
        try
        {
            int dark = 1;
            DwmSetWindowAttribute(Handle, 20, ref dark, sizeof(int));
            int titleColor = BackColor.R | BackColor.G << 8 | BackColor.B << 16;
            DwmSetWindowAttribute(Handle, 35, ref titleColor, sizeof(int));
        }
        catch (DllNotFoundException) { }
        catch (EntryPointNotFoundException) { }

        try
        {
            // Keep WebView2's cache and localStorage outside the distributable folder.
            string profile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "StellarisTechAtlas", "v2", "WebView2");
            var environment = await CoreWebView2Environment.CreateAsync(null, profile, null);
            if (IsDisposed || Disposing) return;
            await view.EnsureCoreWebView2Async(environment);
            if (IsDisposed || Disposing) return;
            var core = view.CoreWebView2;
            view.AllowExternalDrop = false;
            core.SetVirtualHostNameToFolderMapping(Host, Program.Web, CoreWebView2HostResourceAccessKind.Deny);
            core.Settings.AreHostObjectsAllowed = false;
            core.Settings.IsWebMessageEnabled = true;
            core.Settings.IsStatusBarEnabled = false;
            core.Settings.IsSwipeNavigationEnabled = false;
            core.Settings.IsPinchZoomEnabled = false;
            core.Settings.IsZoomControlEnabled = false;
            core.Settings.IsGeneralAutofillEnabled = false;
            core.Settings.IsPasswordAutosaveEnabled = false;

            core.NavigationStarting += (sender, args) => {
                if (IsAtlas(args.Uri)) return;
                args.Cancel = true;
                if (args.IsUserInitiated) OpenExternalLink(args.Uri);
            };
            core.NewWindowRequested += (sender, args) => {
                args.Handled = true;
                if (args.IsUserInitiated && !IsAtlas(args.Uri)) OpenExternalLink(args.Uri);
            };
            core.NavigationCompleted += (sender, args) => {
                if (!args.IsSuccess && args.WebErrorStatus != CoreWebView2WebErrorStatus.OperationCanceled)
                    Fail("无法加载科技树页面。错误代码 " + args.WebErrorStatus);
            };
            core.PermissionRequested += (sender, args) => args.State = CoreWebView2PermissionState.Deny;
            core.WebMessageReceived += OnWebMessage;
            core.DownloadStarting += OnDownload;

            using (var stream = Assembly.GetExecutingAssembly().GetManifestResourceStream("bridge.js"))
            using (var reader = new StreamReader(stream))
                await core.AddScriptToExecuteOnDocumentCreatedAsync(reader.ReadToEnd());
            if (IsDisposed || Disposing) return;
            core.Navigate(Url);
            view.Focus();
        }
        catch (Exception ex) { Fail(ex.Message); }
    }

    private void Fail(string reason)
    {
        if (failed || Disposing || IsDisposed || !IsHandleCreated) return;
        failed = true;
        BeginInvoke(new Action(() => {
            Program.BrowserFallback(reason);
            Close();
        }));
    }

    private static bool IsAtlas(string address)
    {
        return address == Url || address.StartsWith(Url + "#", StringComparison.Ordinal) ||
            address.StartsWith(Url + "?", StringComparison.Ordinal);
    }

    private void OpenExternalLink(string address)
    {
        Uri link;
        if (!Uri.TryCreate(address, UriKind.Absolute, out link) ||
            link.Scheme != Uri.UriSchemeHttps || link.Host == Host || link.UserInfo != "") return;
        BeginInvoke(new Action(() => {
            try { Program.Open(link.AbsoluteUri); }
            catch (Exception ex)
            {
                MessageBox.Show(this, "外部链接打开失败。\n" + ex.Message, Text, MessageBoxButtons.OK,
                    MessageBoxIcon.Information);
            }
        }));
    }

    private void OnWebMessage(object sender, CoreWebView2WebMessageReceivedEventArgs args)
    {
        if (!IsAtlas(args.Source)) return;
        string raw;
        try { raw = args.TryGetWebMessageAsString(); }
        catch (ArgumentException) { return; }
        if (String.IsNullOrEmpty(raw)) return;
        int id;
        string[] parts = raw.Split(new[] { ':' }, 3);
        if (parts.Length != 3 || !Int32.TryParse(parts[0], out id) || id < 1) return;
        string response;
        try
        {
            string payload = "";
            switch (parts[1])
            {
                case "read": payload = store.Read() ?? ""; break;
                case "write": store.Save(parts[2]); break;
                case "open": Program.Open(store.EnsureDirectory()); break;
                default: throw new InvalidOperationException("无法识别的操作。");
            }
            response = id + ":1:" + payload;
        }
        catch (Exception ex)
        {
            response = id + ":0:科技树存档操作失败。" + ex.Message;
        }
        view.CoreWebView2.PostWebMessageAsString(response);
    }

    private void OnDownload(object sender, CoreWebView2DownloadStartingEventArgs args)
    {
        string uri = args.DownloadOperation.Uri;
        string name = Path.GetFileName(args.ResultFilePath);
        string extension = Path.GetExtension(name).ToLowerInvariant();
        bool allowed = uri.StartsWith("blob:https://" + Host + "/", StringComparison.Ordinal) ||
            uri.StartsWith("data:", StringComparison.OrdinalIgnoreCase);
        if (!allowed || (extension != ".json" && extension != ".png"))
        {
            args.Cancel = true;
            return;
        }
        // Return control to WebView2 before opening a modal Windows dialog.
        var deferral = args.GetDeferral();
        BeginInvoke(new Action(() => {
            try
            {
                using (var dialog = new SaveFileDialog())
                {
                    dialog.Title = extension == ".png" ? "导出科技树图片" : "导出科技树存档";
                    dialog.FileName = name;
                    dialog.Filter = extension == ".png" ? "PNG 图片 (*.png)|*.png" : "JSON 存档 (*.json)|*.json";
                    dialog.DefaultExt = extension.Substring(1);
                    dialog.RestoreDirectory = true;
                    if (dialog.ShowDialog(this) != DialogResult.OK ||
                        !Path.GetExtension(dialog.FileName).Equals(extension, StringComparison.OrdinalIgnoreCase))
                    {
                        args.Cancel = true;
                        return;
                    }
                    args.ResultFilePath = dialog.FileName;
                    args.Handled = true;
                }
            }
            catch (Exception ex)
            {
                args.Cancel = true;
                MessageBox.Show(this, "导出失败。\n" + ex.Message, Text, MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
            finally { deferral.Complete(); }
        }));
    }
}
