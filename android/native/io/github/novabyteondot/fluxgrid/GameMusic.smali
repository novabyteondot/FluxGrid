.class public final Lio/github/novabyteondot/fluxgrid/GameMusic;
.super Ljava/lang/Object;
.implements Ljava/lang/Runnable;
.implements Landroid/media/AudioManager$OnAudioFocusChangeListener;
.implements Landroid/media/MediaPlayer$OnPreparedListener;
.implements Landroid/media/MediaPlayer$OnErrorListener;

# The game can only set a percentage. Player, asset and focus stay on the UI thread.
.field private view:Landroid/webkit/WebView;
.field private player:Landroid/media/MediaPlayer;
.field private manager:Landroid/media/AudioManager;
.field private volatile level:I
.field private volatile closed:Z
.field private ready:Z
.field private active:Z
.field private focus:I

.method public constructor <init>(Landroid/webkit/WebView;)V
    .locals 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->view:Landroid/webkit/WebView;
    const/4 v0, 0x1
    iput-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->active:Z
    const/4 v3, 0x0
    :try_start
    invoke-virtual {p1}, Landroid/webkit/WebView;->getContext()Landroid/content/Context;
    move-result-object v0
    const-string v1, "audio"
    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;
    move-result-object v1
    check-cast v1, Landroid/media/AudioManager;
    iput-object v1, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->manager:Landroid/media/AudioManager;
    invoke-virtual {v0}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;
    move-result-object v0
    const-string v1, "game/theme.m4a"
    invoke-virtual {v0, v1}, Landroid/content/res/AssetManager;->openFd(Ljava/lang/String;)Landroid/content/res/AssetFileDescriptor;
    move-result-object v3
    new-instance v0, Landroid/media/MediaPlayer;
    invoke-direct {v0}, Landroid/media/MediaPlayer;-><init>()V
    iput-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->player:Landroid/media/MediaPlayer;
    invoke-virtual {v0, v3}, Landroid/media/MediaPlayer;->setDataSource(Landroid/content/res/AssetFileDescriptor;)V
    invoke-virtual {v3}, Landroid/content/res/AssetFileDescriptor;->close()V
    const/4 v3, 0x0
    invoke-virtual {v0, p0}, Landroid/media/MediaPlayer;->setOnErrorListener(Landroid/media/MediaPlayer$OnErrorListener;)V
    invoke-virtual {v0, p0}, Landroid/media/MediaPlayer;->setOnPreparedListener(Landroid/media/MediaPlayer$OnPreparedListener;)V
    const/4 v1, 0x1
    invoke-virtual {v0, v1}, Landroid/media/MediaPlayer;->setLooping(Z)V
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->prepareAsync()V
    const-string v1, "FluxAudio"
    invoke-virtual {p1, p0, v1}, Landroid/webkit/WebView;->addJavascriptInterface(Ljava/lang/Object;Ljava/lang/String;)V
    :try_end
    .catch Ljava/lang/Exception; {:try_start .. :try_end} :unavailable
    return-void
    :unavailable
    move-exception v2
    if-eqz v3, :cleanup
    :close_start
    invoke-virtual {v3}, Landroid/content/res/AssetFileDescriptor;->close()V
    :close_end
    .catch Ljava/io/IOException; {:close_start .. :close_end} :ignore
    goto :cleanup
    :ignore
    move-exception v2
    :cleanup
    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameMusic;->close()V
    return-void
.end method

.method public setLevel(I)Z
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    iget-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->closed:Z
    if-nez v0, :unavailable
    const/16 v0, 0x64
    invoke-static {v0, p1}, Ljava/lang/Math;->min(II)I
    move-result v0
    const/4 v1, 0x0
    invoke-static {v0, v1}, Ljava/lang/Math;->max(II)I
    move-result v0
    iput v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->level:I
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->view:Landroid/webkit/WebView;
    invoke-virtual {v0, p0}, Landroid/webkit/WebView;->post(Ljava/lang/Runnable;)Z
    move-result v0
    return v0
    :unavailable
    const/4 v0, 0x0
    return v0
.end method

.method public foreground(Z)V
    .locals 0
    iput-boolean p1, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->active:Z
    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameMusic;->run()V
    return-void
.end method

.method public onPrepared(Landroid/media/MediaPlayer;)V
    .locals 1
    const/4 v0, 0x1
    iput-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->ready:Z
    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameMusic;->run()V
    return-void
.end method

.method private abandon()V
    .locals 1
    iget v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->focus:I
    if-eqz v0, :done
    const/4 v0, 0
    iput v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->focus:I
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->manager:Landroid/media/AudioManager;
    invoke-virtual {v0, p0}, Landroid/media/AudioManager;->abandonAudioFocus(Landroid/media/AudioManager$OnAudioFocusChangeListener;)I
    :done
    return-void
.end method

.method public onAudioFocusChange(I)V
    .locals 1
    iget v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->focus:I
    if-eqz v0, :done
    iput p1, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->focus:I
    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameMusic;->run()V
    # A permanent loss has no matching gain callback. Let the next explicit
    # foreground or playback request acquire focus again.
    const/4 v0, -0x1
    if-ne p1, v0, :done
    const/4 v0, 0x0
    iput v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->focus:I
    :done
    return-void
.end method

# Always pause on Activity background, independently of WebView events.
# On a transient focus loss wait for gain. A fresh foreground entry requests focus again.
.method public run()V
    .locals 5
    iget-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->closed:Z
    if-nez v0, :done
    iget-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->ready:Z
    if-eqz v0, :done
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->player:Landroid/media/MediaPlayer;
    :try_start
    iget-boolean v1, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->active:Z
    if-eqz v1, :stop
    iget v1, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->level:I
    if-eqz v1, :stop
    iget v2, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->focus:I
    if-nez v2, :check
    iget-object v2, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->manager:Landroid/media/AudioManager;
    const/4 v3, 0x3
    const/4 v4, 0x1
    invoke-virtual {v2, p0, v3, v4}, Landroid/media/AudioManager;->requestAudioFocus(Landroid/media/AudioManager$OnAudioFocusChangeListener;II)I
    move-result v2
    iput v2, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->focus:I
    :check
    if-lez v2, :pause
    int-to-float v1, v1
    const/high16 v2, 0x42c80000  # 100.0f
    div-float/2addr v1, v2
    invoke-virtual {v0, v1, v1}, Landroid/media/MediaPlayer;->setVolume(FF)V
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->isPlaying()Z
    move-result v1
    if-nez v1, :done
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->start()V
    goto :done
    :stop
    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameMusic;->abandon()V
    :pause
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->isPlaying()Z
    move-result v1
    if-eqz v1, :done
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->pause()V
    :try_end
    .catch Ljava/lang/RuntimeException; {:try_start .. :try_end} :failed
    :done
    return-void
    :failed
    move-exception v1
    const/4 v1, 0x0
    invoke-virtual {p0, v0, v1, v1}, Lio/github/novabyteondot/fluxgrid/GameMusic;->onError(Landroid/media/MediaPlayer;II)Z
    return-void
.end method

.method public onError(Landroid/media/MediaPlayer;II)Z
    .locals 3
    iget-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->closed:Z
    if-nez v0, :done
    invoke-virtual {p0}, Lio/github/novabyteondot/fluxgrid/GameMusic;->close()V
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->view:Landroid/webkit/WebView;
    const-string v1, "window.dispatchEvent(new Event('fluxaudiofallback'))"
    const/4 v2, 0x0
    invoke-virtual {v0, v1, v2}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    :done
    const/4 v0, 0x1
    return v0
.end method

.method public close()V
    .locals 1
    iget-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->closed:Z
    if-nez v0, :done
    const/4 v0, 0x1
    iput-boolean v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->closed:Z
    invoke-direct {p0}, Lio/github/novabyteondot/fluxgrid/GameMusic;->abandon()V
    iget-object v0, p0, Lio/github/novabyteondot/fluxgrid/GameMusic;->player:Landroid/media/MediaPlayer;
    if-eqz v0, :done
    invoke-virtual {v0}, Landroid/media/MediaPlayer;->release()V
    :done
    return-void
.end method
