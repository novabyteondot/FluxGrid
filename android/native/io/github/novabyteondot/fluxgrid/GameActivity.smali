.class public final Lio/github/novabyteondot/fluxgrid/GameActivity;
.super Landroid/app/Activity;


# instance fields
.field private container:Landroid/widget/FrameLayout;

.field private content:Lio/github/novabyteondot/fluxgrid/LocalGame;

.field private game:Landroid/webkit/WebView;

.field private music:Lio/github/novabyteondot/fluxgrid/GameMusic;

.field private paused:Z

.field private phantom:Lio/github/novabyteondot/fluxgrid/PhantomLinks;

.field private studio:Landroid/webkit/WebView;


# direct methods
.method public constructor <init>()V
    .registers 1

    invoke-direct {p0}, Landroid/app/Activity;-><init>()V

    return-void
.end method

.method static synthetic access$000(Lio/github/novabyteondot/fluxgrid/GameActivity;)Lio/github/novabyteondot/fluxgrid/LocalGame;
    .registers 1

    iget-object p0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->content:Lio/github/novabyteondot/fluxgrid/LocalGame;

    return-object p0
.end method

.method static synthetic access$100(Lio/github/novabyteondot/fluxgrid/GameActivity;)Lio/github/novabyteondot/fluxgrid/PhantomLinks;
    .registers 1

    iget-object p0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->phantom:Lio/github/novabyteondot/fluxgrid/PhantomLinks;

    return-object p0
.end method

.method static synthetic access$200(Lio/github/novabyteondot/fluxgrid/GameActivity;Landroid/net/Uri;)V
    .registers 2

    invoke-direct {p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->launchWallet(Landroid/net/Uri;)V

    return-void
.end method

.method static synthetic access$300(Lio/github/novabyteondot/fluxgrid/GameActivity;)Landroid/webkit/WebView;
    .registers 1

    iget-object p0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->studio:Landroid/webkit/WebView;

    return-object p0
.end method

.method static synthetic access$400(Lio/github/novabyteondot/fluxgrid/GameActivity;)V
    .registers 1

    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->closeStudio()V

    return-void
.end method

.method static synthetic access$500(Lio/github/novabyteondot/fluxgrid/GameActivity;)Landroid/webkit/WebView;
    .registers 1

    iget-object p0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    return-object p0
.end method

.method static synthetic access$502(Lio/github/novabyteondot/fluxgrid/GameActivity;Landroid/webkit/WebView;)Landroid/webkit/WebView;
    .registers 2

    iput-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    return-object p1
.end method

.method static synthetic access$600(Lio/github/novabyteondot/fluxgrid/GameActivity;Landroid/webkit/WebView;)V
    .registers 2

    invoke-direct {p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->destroyView(Landroid/webkit/WebView;)V

    return-void
.end method

.method static synthetic access$700(Lio/github/novabyteondot/fluxgrid/GameActivity;Ljava/lang/String;)V
    .registers 2

    invoke-direct {p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->openGame(Ljava/lang/String;)V

    return-void
.end method

.method static synthetic access$800(Lio/github/novabyteondot/fluxgrid/GameActivity;)V
    .registers 1

    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->openStudio()V

    return-void
.end method

.method private callback(Landroid/content/Intent;)Ljava/lang/String;
    .registers 5

    const/4 v0, 0x0

    if-eqz p1, :cond_1b

    const-string v1, "android.intent.action.VIEW"

    invoke-virtual {p1}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v1, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_10

    goto :goto_1b

    :cond_10
    :try_start_10
    iget-object v1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->phantom:Lio/github/novabyteondot/fluxgrid/PhantomLinks;

    invoke-virtual {p1}, Landroid/content/Intent;->getData()Landroid/net/Uri;

    move-result-object p1

    invoke-virtual {v1, p1}, Lio/github/novabyteondot/fluxgrid/PhantomLinks;->take(Landroid/net/Uri;)Ljava/lang/String;

    move-result-object p1
    :try_end_1a
    .catch Ljava/lang/IllegalArgumentException; {:try_start_10 .. :try_end_1a} :catch_1b

    return-object p1

    :catch_1b
    :cond_1b
    :goto_1b
    return-object v0
.end method

.method private syncMusic()V
    .locals 2
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->music:Lio/github/novabyteondot/fluxgrid/GameMusic;
    if-eqz v0, :done
    iget-boolean v1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->paused:Z
    if-nez v1, :pause
    iget-object v1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->studio:Landroid/webkit/WebView;
    if-nez v1, :pause
    const/4 v1, 0x1
    goto :apply
    :pause
    const/4 v1, 0x0
    :apply
    invoke-virtual {v0, v1}, Lio/github/novabyteondot/fluxgrid/GameMusic;->foreground(Z)V
    :done
    return-void
.end method

# Keep the page's music state in sync even when WebView skips visibilitychange.
.method private static pausePage(Landroid/webkit/WebView;)V
    .locals 2

    const-string v0, "window.fluxTheme?.('android',true)"
    const/4 v1, 0x0
    invoke-virtual {p0, v0, v1}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    invoke-virtual {p0}, Landroid/webkit/WebView;->onPause()V
    return-void
.end method

.method private static resumePage(Landroid/webkit/WebView;)V
    .locals 2

    invoke-virtual {p0}, Landroid/webkit/WebView;->onResume()V
    const-string v0, "window.fluxTheme?.('android',false)"
    const/4 v1, 0x0
    invoke-virtual {p0, v0, v1}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    return-void
.end method

.method private closeStudio()V
    .registers 3

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->studio:Landroid/webkit/WebView;

    if-nez v0, :cond_5

    return-void

    :cond_5
    invoke-direct {p0, v0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->destroyView(Landroid/webkit/WebView;)V

    const/4 v0, 0x0

    iput-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->studio:Landroid/webkit/WebView;
    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->syncMusic()V

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    if-eqz v0, :cond_1c

    const/4 v1, 0x0

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setVisibility(I)V

    iget-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->paused:Z

    if-nez v0, :cond_1c

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    invoke-static {v0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->resumePage(Landroid/webkit/WebView;)V

    :cond_1c
    return-void
.end method

.method private createPage(Z)Landroid/webkit/WebView;
    .registers 7

    new-instance v0, Landroid/webkit/WebView;

    invoke-direct {v0, p0}, Landroid/webkit/WebView;-><init>(Landroid/content/Context;)V

    const v1, -0xf8ead8

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setBackgroundColor(I)V

    const/4 v1, 0x2

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setOverScrollMode(I)V

    const/4 v1, 0x0

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setHorizontalScrollBarEnabled(Z)V

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setVerticalScrollBarEnabled(Z)V

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setSaveEnabled(Z)V

    invoke-virtual {v0}, Landroid/webkit/WebView;->getSettings()Landroid/webkit/WebSettings;

    move-result-object v2

    const/4 v3, 0x1

    invoke-virtual {v2, v3}, Landroid/webkit/WebSettings;->setJavaScriptEnabled(Z)V

    invoke-virtual {v2, v3}, Landroid/webkit/WebSettings;->setDomStorageEnabled(Z)V

    invoke-virtual {v2, v1}, Landroid/webkit/WebSettings;->setAllowFileAccess(Z)V

    invoke-virtual {v2, v1}, Landroid/webkit/WebSettings;->setAllowContentAccess(Z)V

    invoke-virtual {v2, v3}, Landroid/webkit/WebSettings;->setMixedContentMode(I)V

    invoke-virtual {v2, v1}, Landroid/webkit/WebSettings;->setMediaPlaybackRequiresUserGesture(Z)V

    invoke-virtual {v2, v1}, Landroid/webkit/WebSettings;->setSupportMultipleWindows(Z)V

    invoke-virtual {v2, v1}, Landroid/webkit/WebSettings;->setJavaScriptCanOpenWindowsAutomatically(Z)V

    invoke-virtual {v2, v1}, Landroid/webkit/WebSettings;->setSupportZoom(Z)V

    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v4, 0x21

    if-lt v3, v4, :cond_42

    invoke-virtual {v2, v1}, Landroid/webkit/WebSettings;->setAlgorithmicDarkeningAllowed(Z)V

    :cond_42
    invoke-static {}, Landroid/webkit/CookieManager;->getInstance()Landroid/webkit/CookieManager;

    move-result-object v2

    invoke-virtual {v2, v0, v1}, Landroid/webkit/CookieManager;->setAcceptThirdPartyCookies(Landroid/webkit/WebView;Z)V

    new-instance v1, Lio/github/novabyteondot/fluxgrid/DisplayClient;

    invoke-direct {v1, p0}, Lio/github/novabyteondot/fluxgrid/DisplayClient;-><init>(Landroid/app/Activity;)V

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setWebChromeClient(Landroid/webkit/WebChromeClient;)V

    new-instance v1, Lio/github/novabyteondot/fluxgrid/GameActivity$1;

    invoke-direct {v1, p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity$1;-><init>(Lio/github/novabyteondot/fluxgrid/GameActivity;Z)V

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setWebViewClient(Landroid/webkit/WebViewClient;)V

    if-nez p1, :skipMusic
    new-instance v1, Lio/github/novabyteondot/fluxgrid/GameMusic;
    invoke-direct {v1, v0}, Lio/github/novabyteondot/fluxgrid/GameMusic;-><init>(Landroid/webkit/WebView;)V
    iput-object v1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->music:Lio/github/novabyteondot/fluxgrid/GameMusic;
    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->syncMusic()V
    :skipMusic
    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->container:Landroid/widget/FrameLayout;

    new-instance v1, Landroid/widget/FrameLayout$LayoutParams;

    const/4 v2, -0x1

    invoke-direct {v1, v2, v2}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    invoke-virtual {p1, v0, v1}, Landroid/widget/FrameLayout;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    return-object v0
.end method

.method private destroyView(Landroid/webkit/WebView;)V
    .registers 3

    if-eqz p1, :cond_a

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->container:Landroid/widget/FrameLayout;

    invoke-virtual {v0, p1}, Landroid/widget/FrameLayout;->removeView(Landroid/view/View;)V

    invoke-virtual {p1}, Landroid/webkit/WebView;->destroy()V

    :cond_a
    return-void
.end method

.method private immersive()V
    .registers 3

    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->getWindow()Landroid/view/Window;

    move-result-object v0

    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    move-result-object v0

    const/16 v1, 0x1706

    invoke-virtual {v0, v1}, Landroid/view/View;->setSystemUiVisibility(I)V

    return-void
.end method

.method private launchWallet(Landroid/net/Uri;)V
    .registers 5

    :try_start_0
    new-instance v0, Landroid/content/Intent;

    const-string v1, "android.intent.action.VIEW"

    invoke-direct {v0, v1, p1}, Landroid/content/Intent;-><init>(Ljava/lang/String;Landroid/net/Uri;)V

    const-string p1, "app.phantom"

    invoke-virtual {v0, p1}, Landroid/content/Intent;->setPackage(Ljava/lang/String;)Landroid/content/Intent;

    move-result-object p1

    const-string v0, "android.intent.category.BROWSABLE"

    invoke-virtual {p1, v0}, Landroid/content/Intent;->addCategory(Ljava/lang/String;)Landroid/content/Intent;

    move-result-object p1

    invoke-virtual {p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->startActivity(Landroid/content/Intent;)V
    :try_end_16
    .catch Landroid/content/ActivityNotFoundException; {:try_start_0 .. :try_end_16} :catch_17
    .catch Ljava/lang/SecurityException; {:try_start_0 .. :try_end_16} :catch_17

    goto :goto_49

    :catch_17
    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->phantom:Lio/github/novabyteondot/fluxgrid/PhantomLinks;

    invoke-virtual {p1}, Lio/github/novabyteondot/fluxgrid/PhantomLinks;->cancel()V

    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    const-string v0, "document.getElementById(\'walletStatus\').textContent=\'Open Phantom on this device, then try again.\'"

    const/4 v1, 0x0

    invoke-virtual {p1, v0, v1}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V

    new-instance p1, Landroid/app/AlertDialog$Builder;

    invoke-direct {p1, p0}, Landroid/app/AlertDialog$Builder;-><init>(Landroid/content/Context;)V

    const-string v0, "Phantom required"

    invoke-virtual {p1, v0}, Landroid/app/AlertDialog$Builder;->setTitle(Ljava/lang/CharSequence;)Landroid/app/AlertDialog$Builder;

    move-result-object p1

    const-string v0, "Install or update Phantom on this device to connect your wallet."

    invoke-virtual {p1, v0}, Landroid/app/AlertDialog$Builder;->setMessage(Ljava/lang/CharSequence;)Landroid/app/AlertDialog$Builder;

    move-result-object p1

    new-instance v0, Lio/github/novabyteondot/fluxgrid/GameActivity$$ExternalSyntheticLambda3;

    invoke-direct {v0, p0}, Lio/github/novabyteondot/fluxgrid/GameActivity$$ExternalSyntheticLambda3;-><init>(Lio/github/novabyteondot/fluxgrid/GameActivity;)V

    const-string v2, "Google Play"

    invoke-virtual {p1, v2, v0}, Landroid/app/AlertDialog$Builder;->setPositiveButton(Ljava/lang/CharSequence;Landroid/content/DialogInterface$OnClickListener;)Landroid/app/AlertDialog$Builder;

    move-result-object p1

    const-string v0, "Cancel"

    invoke-virtual {p1, v0, v1}, Landroid/app/AlertDialog$Builder;->setNegativeButton(Ljava/lang/CharSequence;Landroid/content/DialogInterface$OnClickListener;)Landroid/app/AlertDialog$Builder;

    move-result-object p1

    invoke-virtual {p1}, Landroid/app/AlertDialog$Builder;->show()Landroid/app/AlertDialog;

    :goto_49
    return-void
.end method

.method private openGame(Ljava/lang/String;)V
    .registers 3

    const/4 v0, 0x0

    :try_start_1
    invoke-direct {p0, v0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->createPage(Z)Landroid/webkit/WebView;

    move-result-object v0

    iput-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;
    :try_end_7
    .catch Ljava/lang/RuntimeException; {:try_start_1 .. :try_end_7} :catch_b

    invoke-virtual {v0, p1}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V

    return-void

    :catch_b
    const-string p1, "Update Android System WebView, then reopen FluxGrid."

    invoke-direct {p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->problem(Ljava/lang/String;)V

    return-void
.end method

.method private openStudio()V
    .registers 3

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->studio:Landroid/webkit/WebView;

    if-nez v0, :cond_25

    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->isFinishing()Z

    move-result v0

    if-nez v0, :cond_25

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    if-nez v0, :cond_f

    goto :goto_25

    :cond_f
    invoke-static {v0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->pausePage(Landroid/webkit/WebView;)V

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    const/16 v1, 0x8

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setVisibility(I)V

    const/4 v0, 0x1

    invoke-direct {p0, v0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->createPage(Z)Landroid/webkit/WebView;

    move-result-object v0

    iput-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->studio:Landroid/webkit/WebView;
    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->syncMusic()V

    const-string v1, "https://novabyteondot.github.io/FluxGrid/#cyfur"

    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V

    :cond_25
    :goto_25
    return-void
.end method

.method private problem(Ljava/lang/String;)V
    .registers 4

    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->isFinishing()Z

    move-result v0

    if-nez v0, :cond_2c

    new-instance v0, Landroid/app/AlertDialog$Builder;

    invoke-direct {v0, p0}, Landroid/app/AlertDialog$Builder;-><init>(Landroid/content/Context;)V

    const-string v1, "FluxGrid"

    invoke-virtual {v0, v1}, Landroid/app/AlertDialog$Builder;->setTitle(Ljava/lang/CharSequence;)Landroid/app/AlertDialog$Builder;

    move-result-object v0

    invoke-virtual {v0, p1}, Landroid/app/AlertDialog$Builder;->setMessage(Ljava/lang/CharSequence;)Landroid/app/AlertDialog$Builder;

    move-result-object p1

    new-instance v0, Lio/github/novabyteondot/fluxgrid/GameActivity$$ExternalSyntheticLambda0;

    invoke-direct {v0, p0}, Lio/github/novabyteondot/fluxgrid/GameActivity$$ExternalSyntheticLambda0;-><init>(Lio/github/novabyteondot/fluxgrid/GameActivity;)V

    const-string v1, "Close"

    invoke-virtual {p1, v1, v0}, Landroid/app/AlertDialog$Builder;->setPositiveButton(Ljava/lang/CharSequence;Landroid/content/DialogInterface$OnClickListener;)Landroid/app/AlertDialog$Builder;

    move-result-object p1

    new-instance v0, Lio/github/novabyteondot/fluxgrid/GameActivity$$ExternalSyntheticLambda1;

    invoke-direct {v0, p0}, Lio/github/novabyteondot/fluxgrid/GameActivity$$ExternalSyntheticLambda1;-><init>(Lio/github/novabyteondot/fluxgrid/GameActivity;)V

    invoke-virtual {p1, v0}, Landroid/app/AlertDialog$Builder;->setOnCancelListener(Landroid/content/DialogInterface$OnCancelListener;)Landroid/app/AlertDialog$Builder;

    move-result-object p1

    invoke-virtual {p1}, Landroid/app/AlertDialog$Builder;->show()Landroid/app/AlertDialog;

    :cond_2c
    return-void
.end method


# virtual methods
.method synthetic lambda$launchWallet$2$io-github-novabyteondot-fluxgrid-GameActivity(Landroid/content/DialogInterface;I)V
    .registers 4

    .line 0
    :try_start_0
    new-instance p1, Landroid/content/Intent;

    const-string p2, "android.intent.action.VIEW"

    const-string v0, "https://play.google.com/store/apps/details?id=app.phantom"

    invoke-static {v0}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    move-result-object v0

    invoke-direct {p1, p2, v0}, Landroid/content/Intent;-><init>(Ljava/lang/String;Landroid/net/Uri;)V

    invoke-virtual {p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->startActivity(Landroid/content/Intent;)V
    :try_end_10
    .catch Landroid/content/ActivityNotFoundException; {:try_start_0 .. :try_end_10} :catch_11

    goto :goto_1b

    :catch_11
    const-string p1, "Search Google Play for Phantom."

    const/4 p2, 0x1

    invoke-static {p0, p1, p2}, Landroid/widget/Toast;->makeText(Landroid/content/Context;Ljava/lang/CharSequence;I)Landroid/widget/Toast;

    move-result-object p1

    invoke-virtual {p1}, Landroid/widget/Toast;->show()V

    :goto_1b
    return-void
.end method

.method synthetic lambda$onBackPressed$3$io-github-novabyteondot-fluxgrid-GameActivity(Ljava/lang/String;)V
    .registers 3

    .line 0
    const-string v0, "true"

    invoke-virtual {v0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p1

    if-nez p1, :cond_18

    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->isFinishing()Z

    move-result p1

    if-nez p1, :cond_18

    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->isDestroyed()Z

    move-result p1

    if-nez p1, :cond_18

    const/4 p1, 0x1

    invoke-virtual {p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->moveTaskToBack(Z)Z

    :cond_18
    return-void
.end method

.method synthetic lambda$problem$0$io-github-novabyteondot-fluxgrid-GameActivity(Landroid/content/DialogInterface;I)V
    .registers 3

    .line 0
    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->finish()V

    return-void
.end method

.method synthetic lambda$problem$1$io-github-novabyteondot-fluxgrid-GameActivity(Landroid/content/DialogInterface;)V
    .registers 2

    .line 0
    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->finish()V

    return-void
.end method

.method public onBackPressed()V
    .registers 4

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->studio:Landroid/webkit/WebView;

    if-eqz v0, :cond_8

    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->closeStudio()V

    return-void

    :cond_8
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    if-nez v0, :cond_10

    invoke-super {p0}, Landroid/app/Activity;->onBackPressed()V

    return-void

    :cond_10
    new-instance v1, Lio/github/novabyteondot/fluxgrid/GameActivity$$ExternalSyntheticLambda2;

    invoke-direct {v1, p0}, Lio/github/novabyteondot/fluxgrid/GameActivity$$ExternalSyntheticLambda2;-><init>(Lio/github/novabyteondot/fluxgrid/GameActivity;)V

    const-string v2, "typeof window.fluxAndroidBack===\'function\' && window.fluxAndroidBack()"

    invoke-virtual {v0, v2, v1}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V

    return-void
.end method

.method protected onCreate(Landroid/os/Bundle;)V
    .registers 4

    invoke-super {p0, p1}, Landroid/app/Activity;->onCreate(Landroid/os/Bundle;)V

    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->getWindow()Landroid/view/Window;

    move-result-object p1

    const/16 v0, 0x80

    invoke-virtual {p1, v0}, Landroid/view/Window;->addFlags(I)V

    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->immersive()V

    new-instance p1, Landroid/widget/FrameLayout;

    invoke-direct {p1, p0}, Landroid/widget/FrameLayout;-><init>(Landroid/content/Context;)V

    iput-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->container:Landroid/widget/FrameLayout;

    const v0, -0xf8ead8

    invoke-virtual {p1, v0}, Landroid/widget/FrameLayout;->setBackgroundColor(I)V

    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->container:Landroid/widget/FrameLayout;

    invoke-virtual {p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->setContentView(Landroid/view/View;)V

    new-instance p1, Lio/github/novabyteondot/fluxgrid/PhantomLinks;

    invoke-direct {p1, p0}, Lio/github/novabyteondot/fluxgrid/PhantomLinks;-><init>(Landroid/content/Context;)V

    iput-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->phantom:Lio/github/novabyteondot/fluxgrid/PhantomLinks;

    :try_start_28
    new-instance p1, Lio/github/novabyteondot/fluxgrid/LocalGame;

    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->getAssets()Landroid/content/res/AssetManager;

    move-result-object v0

    invoke-direct {p1, v0}, Lio/github/novabyteondot/fluxgrid/LocalGame;-><init>(Landroid/content/res/AssetManager;)V

    iput-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->content:Lio/github/novabyteondot/fluxgrid/LocalGame;
    :try_end_33
    .catch Ljava/io/IOException; {:try_start_28 .. :try_end_33} :catch_50

    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->getIntent()Landroid/content/Intent;

    move-result-object p1

    invoke-direct {p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->callback(Landroid/content/Intent;)Ljava/lang/String;

    move-result-object v0

    if-eqz p1, :cond_47

    new-instance p1, Landroid/content/Intent;

    const-class v1, Lio/github/novabyteondot/fluxgrid/GameActivity;

    invoke-direct {p1, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    invoke-virtual {p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->setIntent(Landroid/content/Intent;)V

    :cond_47
    if-eqz v0, :cond_4a

    goto :goto_4c

    :cond_4a
    const-string v0, "https://novabyteondot.github.io/FluxGrid/"

    :goto_4c
    invoke-direct {p0, v0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->openGame(Ljava/lang/String;)V

    return-void

    :catch_50
    const-string p1, "The game files are missing. Reinstall FluxGrid."

    invoke-direct {p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->problem(Ljava/lang/String;)V

    return-void
.end method

.method protected onDestroy()V
    .registers 3
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->music:Lio/github/novabyteondot/fluxgrid/GameMusic;
    if-eqz v0, :noMusic
    invoke-virtual {v0}, Lio/github/novabyteondot/fluxgrid/GameMusic;->close()V
    :noMusic

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->studio:Landroid/webkit/WebView;

    invoke-direct {p0, v0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->destroyView(Landroid/webkit/WebView;)V

    const/4 v0, 0x0

    iput-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->studio:Landroid/webkit/WebView;

    iget-object v1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    invoke-direct {p0, v1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->destroyView(Landroid/webkit/WebView;)V

    iput-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    invoke-super {p0}, Landroid/app/Activity;->onDestroy()V

    return-void
.end method

.method protected onNewIntent(Landroid/content/Intent;)V
    .registers 3

    invoke-super {p0, p1}, Landroid/app/Activity;->onNewIntent(Landroid/content/Intent;)V

    invoke-direct {p0, p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->callback(Landroid/content/Intent;)Ljava/lang/String;

    move-result-object p1

    if-eqz p1, :cond_15

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    if-eqz v0, :cond_15

    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->closeStudio()V

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    invoke-virtual {v0, p1}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V

    :cond_15
    return-void
.end method

.method protected onPause()V
    .registers 2

    const/4 v0, 0x1

    iput-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->paused:Z
    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->syncMusic()V

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->studio:Landroid/webkit/WebView;

    if-eqz v0, :cond_8

    goto :goto_a

    :cond_8
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    :goto_a
    if-eqz v0, :cond_f

    invoke-static {v0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->pausePage(Landroid/webkit/WebView;)V

    :cond_f
    invoke-super {p0}, Landroid/app/Activity;->onPause()V

    return-void
.end method

.method protected onResume()V
    .registers 2

    invoke-super {p0}, Landroid/app/Activity;->onResume()V

    const/4 v0, 0x0

    iput-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->paused:Z
    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->syncMusic()V

    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->immersive()V

    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->studio:Landroid/webkit/WebView;

    if-eqz v0, :cond_e

    goto :goto_10

    :cond_e
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;

    :goto_10
    if-eqz v0, :cond_15

    invoke-static {v0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->resumePage(Landroid/webkit/WebView;)V

    :cond_15
    return-void
.end method

.method public onWindowFocusChanged(Z)V
    .registers 2

    invoke-super {p0, p1}, Landroid/app/Activity;->onWindowFocusChanged(Z)V

    if-eqz p1, :cond_8

    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->immersive()V
    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->syncMusic()V

    :cond_8
    return-void
.end method
