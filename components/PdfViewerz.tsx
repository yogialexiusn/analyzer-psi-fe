"use client";

import { Document, Page, pdfjs } from "react-pdf";
import { useEffect, useRef, useState } from "react";
import axios from "axios";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.mjs";

type Props = {
    src?: string;
    slug: string;
};

export default function PdfViewerz({ src, slug }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);

    const [page, setPage] = useState(1);
    const [pageInput, setPageInput] = useState("1");
    const [numPages, setNumPages] = useState(1);

    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [touchStartX, setTouchStartX] = useState(0);

    const [pageDims, setPageDims] = useState({ width: 1, height: 1 });
    const [pageScale, setPageScale] = useState(1);
    const touchStartXRef = useRef(0); // buat tochscreen kiri kanan
    // touch swipe
    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartXRef.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (!containerRef.current) return;
        const touchEndX = e.changedTouches[0].clientX;
        const deltaX = touchEndX - touchStartXRef.current;

        const mobile = containerRef.current.offsetWidth < 768;
        if (!mobile) return;

        const threshold = 50;
        if (deltaX > threshold && page > 1) {
            setPage(p => {
                const newPage = p - 1;
                setPageInput(String(newPage));
                return newPage;
            });
        } else if (deltaX < -threshold && page < numPages) {
            setPage(p => {
                const newPage = p + 1;
                setPageInput(String(newPage));
                return newPage;
            });
        }
    };

    // save page
    const savePage = async () => {
        try {
            await axios.post("/book/savePages", { page, slug });
        } catch (err) {
            console.log("Failed to save page for slug:", slug);
        }
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isFullscreen) return; // hanya fullscreen
            if (e.key === "ArrowRight" && page < numPages) {
                setPage(p => {
                    const newPage = p + 1;
                    setPageInput(String(newPage));
                    return newPage;
                });
            } else if (e.key === "ArrowLeft" && page > 1) {
                setPage(p => {
                    const newPage = p - 1;
                    setPageInput(String(newPage));
                    return newPage;
                });
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isFullscreen, page, numPages]);


    useEffect(() => {
        savePage();
    }, [page]);

    // update mobile & container size
    useEffect(() => {
        const updateSize = () => {
            if (!containerRef.current) return;
            setIsMobile(containerRef.current.offsetWidth < 768);

            if (isFullscreen && pageDims.width && pageDims.height) {
                const scale = Math.min(
                    window.innerWidth / pageDims.width,
                    window.innerHeight / pageDims.height
                );
                setPageScale(scale);
            }
        };

        window.addEventListener("resize", updateSize);
        updateSize();

        const onFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
            setTimeout(updateSize, 50);
        };
        document.addEventListener("fullscreenchange", onFullscreenChange);

        return () => {
            window.removeEventListener("resize", updateSize);
            document.removeEventListener("fullscreenchange", onFullscreenChange);
        };
    }, [isFullscreen, pageDims]);

    const toggleFullscreen = async () => {
        if (!wrapperRef.current) return;
        if (!document.fullscreenElement) await wrapperRef.current.requestFullscreen();
        else await document.exitFullscreen();
    };

    const goToPage = (value: string) => {
        const pageNumber = Number(value);
        if (!pageNumber) return;
        const safePage = Math.min(Math.max(pageNumber, 1), numPages);
        setPage(safePage);
        setPageInput(String(safePage));
    };

    return (
        <div
            ref={wrapperRef}
            className={`bg-gray-100 flex flex-col ${isFullscreen ? "fixed top-0 left-0 w-screen h-screen z-50" : "rounded-xl"
                }`}
        >
            {/* Toolbar overlay */}
            <div className="flex items-center p-2 bg-white bg-opacity-90 z-10">
                <button
                    disabled={page === 1}
                    onClick={() => {
                        setPage(p => {
                            const newPage = Math.max(p - 1, 1);
                            setPageInput(String(newPage));
                            return newPage;
                        });
                    }}
                    className="px-3 py-1 border rounded disabled:opacity-40"
                >
                    Prev
                </button>

                <div className="flex items-center gap-1 text-sm mx-2">
                    <span>Page</span>
                    <input
                        type="number"
                        min={1}
                        max={numPages}
                        value={pageInput}
                        onChange={(e) => setPageInput(e.target.value)}
                        onBlur={() => goToPage(pageInput)}
                        onKeyDown={(e) => e.key === "Enter" && goToPage(pageInput)}
                        className="w-16 px-2 py-1 border rounded text-center"
                    />
                    <span>/ {numPages}</span>
                </div>

                <button
                    disabled={page === numPages}
                    onClick={() => {
                        setPage(p => {
                            const newPage = Math.min(p + 1, numPages);
                            setPageInput(String(newPage));
                            return newPage;
                        });
                    }}
                    className="px-3 py-1 border rounded disabled:opacity-40"
                >
                    Next
                </button>

                <div className="flex-1" />

                <button onClick={toggleFullscreen} className="px-3 py-1 border rounded">
                    {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                </button>
            </div>

            {/* PDF Container */}
            <div
                ref={containerRef}
                className={`flex-1 flex items-center justify-center w-full h-full ${isFullscreen ? "overflow-hidden" : "overflow-auto"
                    }`}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <Document
                    file={src}
                    onLoadSuccess={({ numPages }) => setNumPages(numPages)}
                >
                    <Page
                        pageNumber={page}
                        onLoadSuccess={(pageObj) => {
                            const pdfWidth = pageObj.originalWidth;
                            const pdfHeight = pageObj.originalHeight;
                            setPageDims({ width: pdfWidth, height: pdfHeight });

                            if (isFullscreen) {
                                const scale = Math.min(
                                    window.innerWidth / pdfWidth,
                                    window.innerHeight / pdfHeight
                                );
                                setPageScale(scale);
                            }
                        }}
                        scale={isFullscreen ? pageScale : undefined}
                        width={!isFullscreen ? containerRef.current?.offsetWidth : undefined}
                    />
                </Document>
            </div>
        </div>
    );
}
