.class Lio/github/novabyteondot/fluxgrid/GameActivity$1;
.super Landroid/webkit/WebViewClient;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lio/github/novabyteondot/fluxgrid/GameActivity;->createPage(Z)Landroid/webkit/WebView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

.field final synthetic val$preview:Z


# direct methods
.method constructor <init>(Lio/github/novabyteondot/fluxgrid/GameActivity;Z)V
    .registers 3
    .annotation system Ldalvik/annotation/MethodParameters;
        accessFlags = {
            0x8010,
            0x1010
        }
        names = {
            null,
            null
        }
    .end annotation

    iput-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    iput-boolean p2, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->val$preview:Z

    invoke-direct {p0}, Landroid/webkit/WebViewClient;-><init>()V

    return-void
.end method


# virtual methods
.method synthetic lambda$onRenderProcessGone$2$io-github-novabyteondot-fluxgrid-GameActivity$1(Landroid/content/DialogInterface;I)V
    .registers 3

    .line 0
    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    const-string p2, "https://novabyteondot.github.io/FluxGrid/"

    # invokes: Lio/github/novabyteondot/fluxgrid/GameActivity;->openGame(Ljava/lang/String;)V
    invoke-static {p1, p2}, Lio/github/novabyteondot/fluxgrid/GameActivity;->access$700(Lio/github/novabyteondot/fluxgrid/GameActivity;Ljava/lang/String;)V

    return-void
.end method

.method synthetic lambda$onRenderProcessGone$3$io-github-novabyteondot-fluxgrid-GameActivity$1(Landroid/content/DialogInterface;I)V
    .registers 3

    .line 0
    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    invoke-virtual {p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->finish()V

    return-void
.end method

.method synthetic lambda$shouldOverrideUrlLoading$0$io-github-novabyteondot-fluxgrid-GameActivity$1()V
    .registers 2

    .line 0
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    # invokes: Lio/github/novabyteondot/fluxgrid/GameActivity;->openStudio()V
    invoke-static {v0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->access$800(Lio/github/novabyteondot/fluxgrid/GameActivity;)V

    return-void
.end method

.method synthetic lambda$shouldOverrideUrlLoading$1$io-github-novabyteondot-fluxgrid-GameActivity$1()V
    .registers 2

    .line 0
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    # invokes: Lio/github/novabyteondot/fluxgrid/GameActivity;->closeStudio()V
    invoke-static {v0}, Lio/github/novabyteondot/fluxgrid/GameActivity;->access$400(Lio/github/novabyteondot/fluxgrid/GameActivity;)V

    return-void
.end method

.method public onPageFinished(Landroid/webkit/WebView;Ljava/lang/String;)V
    .registers 3

    invoke-virtual {p1}, Landroid/webkit/WebView;->clearHistory()V

    return-void
.end method

.method public onRenderProcessGone(Landroid/webkit/WebView;Landroid/webkit/RenderProcessGoneDetail;)Z
    .registers 4

    iget-object p2, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    # getter for: Lio/github/novabyteondot/fluxgrid/GameActivity;->studio:Landroid/webkit/WebView;
    invoke-static {p2}, Lio/github/novabyteondot/fluxgrid/GameActivity;->access$300(Lio/github/novabyteondot/fluxgrid/GameActivity;)Landroid/webkit/WebView;

    move-result-object p2

    if-ne p1, p2, :cond_e

    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    # invokes: Lio/github/novabyteondot/fluxgrid/GameActivity;->closeStudio()V
    invoke-static {p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->access$400(Lio/github/novabyteondot/fluxgrid/GameActivity;)V

    goto :goto_5e

    :cond_e
    iget-object p2, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    # getter for: Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;
    invoke-static {p2}, Lio/github/novabyteondot/fluxgrid/GameActivity;->access$500(Lio/github/novabyteondot/fluxgrid/GameActivity;)Landroid/webkit/WebView;

    move-result-object p2

    if-ne p1, p2, :cond_5e

    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    # getter for: Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;
    invoke-static {p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->access$500(Lio/github/novabyteondot/fluxgrid/GameActivity;)Landroid/webkit/WebView;

    move-result-object p2

    # invokes: Lio/github/novabyteondot/fluxgrid/GameActivity;->destroyView(Landroid/webkit/WebView;)V
    invoke-static {p1, p2}, Lio/github/novabyteondot/fluxgrid/GameActivity;->access$600(Lio/github/novabyteondot/fluxgrid/GameActivity;Landroid/webkit/WebView;)V

    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    const/4 p2, 0x0

    # setter for: Lio/github/novabyteondot/fluxgrid/GameActivity;->game:Landroid/webkit/WebView;
    invoke-static {p1, p2}, Lio/github/novabyteondot/fluxgrid/GameActivity;->access$502(Lio/github/novabyteondot/fluxgrid/GameActivity;Landroid/webkit/WebView;)Landroid/webkit/WebView;

    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    invoke-virtual {p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->isFinishing()Z

    move-result p1

    if-nez p1, :cond_5e

    new-instance p1, Landroid/app/AlertDialog$Builder;

    iget-object p2, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    invoke-direct {p1, p2}, Landroid/app/AlertDialog$Builder;-><init>(Landroid/content/Context;)V

    const-string p2, "FluxGrid"

    invoke-virtual {p1, p2}, Landroid/app/AlertDialog$Builder;->setTitle(Ljava/lang/CharSequence;)Landroid/app/AlertDialog$Builder;

    move-result-object p1

    const-string p2, "The game display stopped. Reopen your saved campaign?"

    invoke-virtual {p1, p2}, Landroid/app/AlertDialog$Builder;->setMessage(Ljava/lang/CharSequence;)Landroid/app/AlertDialog$Builder;

    move-result-object p1

    new-instance p2, Lio/github/novabyteondot/fluxgrid/GameActivity$1$$ExternalSyntheticLambda2;

    invoke-direct {p2, p0}, Lio/github/novabyteondot/fluxgrid/GameActivity$1$$ExternalSyntheticLambda2;-><init>(Lio/github/novabyteondot/fluxgrid/GameActivity$1;)V

    const-string v0, "Reload"

    invoke-virtual {p1, v0, p2}, Landroid/app/AlertDialog$Builder;->setPositiveButton(Ljava/lang/CharSequence;Landroid/content/DialogInterface$OnClickListener;)Landroid/app/AlertDialog$Builder;

    move-result-object p1

    new-instance p2, Lio/github/novabyteondot/fluxgrid/GameActivity$1$$ExternalSyntheticLambda3;

    invoke-direct {p2, p0}, Lio/github/novabyteondot/fluxgrid/GameActivity$1$$ExternalSyntheticLambda3;-><init>(Lio/github/novabyteondot/fluxgrid/GameActivity$1;)V

    const-string v0, "Close"

    invoke-virtual {p1, v0, p2}, Landroid/app/AlertDialog$Builder;->setNegativeButton(Ljava/lang/CharSequence;Landroid/content/DialogInterface$OnClickListener;)Landroid/app/AlertDialog$Builder;

    move-result-object p1

    const/4 p2, 0x0

    invoke-virtual {p1, p2}, Landroid/app/AlertDialog$Builder;->setCancelable(Z)Landroid/app/AlertDialog$Builder;

    move-result-object p1

    invoke-virtual {p1}, Landroid/app/AlertDialog$Builder;->show()Landroid/app/AlertDialog;

    :cond_5e
    :goto_5e
    const/4 p1, 0x1

    return p1
.end method

.method public shouldInterceptRequest(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;)Landroid/webkit/WebResourceResponse;
    .registers 3

    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    # getter for: Lio/github/novabyteondot/fluxgrid/GameActivity;->content:Lio/github/novabyteondot/fluxgrid/LocalGame;
    invoke-static {p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->access$000(Lio/github/novabyteondot/fluxgrid/GameActivity;)Lio/github/novabyteondot/fluxgrid/LocalGame;

    move-result-object p1

    invoke-virtual {p1, p2}, Lio/github/novabyteondot/fluxgrid/LocalGame;->response(Landroid/webkit/WebResourceRequest;)Landroid/webkit/WebResourceResponse;

    move-result-object p1

    return-object p1
.end method

.method public shouldOverrideUrlLoading(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;)Z
    .registers 6

    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->isForMainFrame()Z

    move-result v0

    const/4 v1, 0x1

    if-nez v0, :cond_8

    return v1

    :cond_8
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->getUrl()Landroid/net/Uri;

    move-result-object p2

    invoke-static {p2}, Lio/github/novabyteondot/fluxgrid/LocalGame;->onSite(Landroid/net/Uri;)Z

    move-result v0

    if-eqz v0, :cond_4d

    iget-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->val$preview:Z

    if-nez v0, :cond_2b

    const-string v0, "/FluxGrid/open-characters"

    invoke-virtual {p2}, Landroid/net/Uri;->getEncodedPath()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_2b

    new-instance p2, Lio/github/novabyteondot/fluxgrid/GameActivity$1$$ExternalSyntheticLambda0;

    invoke-direct {p2, p0}, Lio/github/novabyteondot/fluxgrid/GameActivity$1$$ExternalSyntheticLambda0;-><init>(Lio/github/novabyteondot/fluxgrid/GameActivity$1;)V

    :goto_27
    invoke-virtual {p1, p2}, Landroid/webkit/WebView;->post(Ljava/lang/Runnable;)Z

    return v1

    :cond_2b
    iget-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->val$preview:Z

    if-eqz v0, :cond_41

    const-string v0, "/FluxGrid/close-characters"

    invoke-virtual {p2}, Landroid/net/Uri;->getEncodedPath()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_41

    new-instance p2, Lio/github/novabyteondot/fluxgrid/GameActivity$1$$ExternalSyntheticLambda1;

    invoke-direct {p2, p0}, Lio/github/novabyteondot/fluxgrid/GameActivity$1$$ExternalSyntheticLambda1;-><init>(Lio/github/novabyteondot/fluxgrid/GameActivity$1;)V

    goto :goto_27

    :cond_41
    const-string p1, "/FluxGrid/"

    invoke-virtual {p2}, Landroid/net/Uri;->getEncodedPath()Ljava/lang/String;

    move-result-object p2

    invoke-virtual {p1, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p1

    xor-int/2addr p1, v1

    return p1

    :cond_4d
    iget-boolean p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->val$preview:Z

    if-nez p1, :cond_62

    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    # getter for: Lio/github/novabyteondot/fluxgrid/GameActivity;->phantom:Lio/github/novabyteondot/fluxgrid/PhantomLinks;
    invoke-static {p1}, Lio/github/novabyteondot/fluxgrid/GameActivity;->access$100(Lio/github/novabyteondot/fluxgrid/GameActivity;)Lio/github/novabyteondot/fluxgrid/PhantomLinks;

    move-result-object p1

    invoke-virtual {p1, p2}, Lio/github/novabyteondot/fluxgrid/PhantomLinks;->start(Landroid/net/Uri;)Z

    move-result p1

    if-eqz p1, :cond_62

    iget-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameActivity$1;->this$0:Lio/github/novabyteondot/fluxgrid/GameActivity;

    # invokes: Lio/github/novabyteondot/fluxgrid/GameActivity;->launchWallet(Landroid/net/Uri;)V
    invoke-static {p1, p2}, Lio/github/novabyteondot/fluxgrid/GameActivity;->access$200(Lio/github/novabyteondot/fluxgrid/GameActivity;Landroid/net/Uri;)V

    :cond_62
    return v1
.end method
